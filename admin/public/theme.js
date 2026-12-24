// Before first paint: the look chosen with the button, else the device's. A file of its own because the page's rules allow
// no inline script.
var dark = matchMedia('(prefers-color-scheme: dark)')
function paint() { document.documentElement.dataset.theme = localStorage.getItem('theme') || (dark.matches ? 'dark' : 'light') }
paint()
dark.addEventListener('change', paint)
