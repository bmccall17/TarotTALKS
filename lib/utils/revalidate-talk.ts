import { revalidatePath } from 'next/cache';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { talks } from '@/lib/db/schema';

/**
 * Refresh a talk's public page after an admin edit.
 *
 * Talk pages are cached for 24h, so any write that changes what they show must
 * call this. The write has already succeeded by then, so a failed lookup is
 * logged instead of thrown: the page then catches up when its cache expires.
 */
export async function revalidateTalkPage(talkId: string) {
  try {
    const [talk] = await db
      .select({ slug: talks.slug })
      .from(talks)
      .where(eq(talks.id, talkId))
      .limit(1);

    if (talk) {
      revalidatePath(`/talks/${talk.slug}`);
    }
  } catch (error) {
    console.error(`Failed to revalidate page for talk ${talkId}:`, error);
  }
}
