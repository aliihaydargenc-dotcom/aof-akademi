import { courses } from '../../../src/data/courses';

export function generateStaticParams() {
  return courses.map(course => ({ course: course.id }));
}

export const dynamic = 'force-static';

export async function GET(_: Request, { params }: { params: Promise<{ course: string }> }) {
  const { course } = await params;
  const found = courses.find(item => item.id === course);
  if (!found) return new Response(null, { status: 404 });
  return Response.json(found, { headers: { 'Cache-Control': 'public, max-age=0, must-revalidate', 'X-Content-Type-Options': 'nosniff' } });
}
