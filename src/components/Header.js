
export default function Header() {
  return (

    <header>
        <nav class="navbar navbar-expand-lg bg-light border-bottom p-0">
  <div class="container">
    <a class="navbar-brand" href="/">Sai Srikanth</a>
    <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler border-0 shadow-none">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="">
  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
</svg>

      </span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavDropdown">
      <ul class="navbar-nav ms-auto nav-underline">

        <li class="nav-item ">
          <a class="nav-link" href="/">Thoughts</a>
        </li>
        <li class="nav-item ">
          <a class="nav-link" href="/projects">Projects</a>
        </li>
        <li class="nav-item ">
          <a class="nav-link" href="/contact">Connect</a>
        </li>

      </ul>
    </div>
  </div>
</nav>
    </header>
  );
}