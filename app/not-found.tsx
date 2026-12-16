import { docs } from "./links";

export default function NotFound() {
  return (
    <main className="redirect">
      <p>
        There is no page here.<br />
        <a href="/">Go to the TuSK home page</a> or <a href={docs()}>read the docs</a>.
      </p>
    </main>
  );
}
