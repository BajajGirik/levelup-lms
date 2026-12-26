import { App } from "@/components/App";
import { getCourse } from "@/lib/course";

/** Every address loads the same course. The screen is chosen in the browser, where progress lives. */
export default async function Page() {
  return <App course={await getCourse()} />;
}
