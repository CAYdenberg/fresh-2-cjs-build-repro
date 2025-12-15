# Demonstration of `Cannot access 'X' before initialization` error in Fresh

- `deno task dev` - works
- `deno task build` then `deno task start` - does not work

Also, resetting to the initial commit or commenting out the use of sharp will result in a successful build.

The issue probably stems from sharp being written in CJS. Still, it would be awesome
if deno install or Fresh or the Fresh vite plugin could issue a warning when encoutering
CJS, it is very difficult to debug when a project is working fine in development mode
and then fails at _the very last step_.
