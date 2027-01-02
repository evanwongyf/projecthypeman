import { GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import { settleBook, type NavBook } from '../../../src/lib/navigation/model.js'
import { r2, R2_BUCKET, r2Key } from './r2.js'

/** One navigation book per account, kept apart from the teaching data. */
const bookKey = (u: string) => r2Key('navigation', u.toLowerCase(), 'book.json')

const statusOf = (err: unknown) => (err as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode

async function load(u: string): Promise<{ book: NavBook; etag: string | undefined }> {
  try {
    const res = await r2.send(new GetObjectCommand({ Bucket: R2_BUCKET, Key: bookKey(u) }))
    const saved = JSON.parse(await res.Body!.transformToString()) as Partial<NavBook>
    return { book: settleBook(saved), etag: res.ETag }
  } catch (err) {
    if ((err instanceof Error && err.name === 'NoSuchKey') || statusOf(err) === 404) return { book: settleBook({}), etag: undefined }
    throw err
  }
}

export const readBook = async (u: string) => (await load(u)).book

/**
 * Read, change, write. The write only lands if nobody else wrote in between;
 * otherwise it starts again from what they saved, so a pace run recorded on a
 * phone and a leg added on a laptop are both kept.
 */
export async function changeBook<T>(u: string, fn: (book: NavBook) => T): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    const { book, etag } = await load(u)
    const result = fn(book)
    try {
      await r2.send(
        new PutObjectCommand({
          Bucket: R2_BUCKET,
          Key: bookKey(u),
          Body: JSON.stringify(book),
          ContentType: 'application/json',
          ...(etag ? { IfMatch: etag } : { IfNoneMatch: '*' }),
        })
      )
      return result
    } catch (err) {
      const clash = statusOf(err) === 412 || statusOf(err) === 409
      if (!clash || attempt >= 7) throw err
      await new Promise((r) => setTimeout(r, 40 * (attempt + 1) + Math.random() * 60))
    }
  }
}
