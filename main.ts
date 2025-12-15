import { App, staticFiles } from "fresh";
import { define, type State } from "./utils.ts";
import sharp from "sharp";

export const app = new App<State>();

app.use(staticFiles());

// Pass a shared value from a middleware
app.use(async (ctx) => {
  ctx.state.shared = "hello";
  return await ctx.next();
});

// this is the same as the /api/:name route defined via a file. feel free to delete this!
app.get("/api2/:name", (ctx) => {
  const name = ctx.params.name;
  return new Response(
    `Hello, ${name.charAt(0).toUpperCase() + name.slice(1)}!`,
  );
});

// this can also be defined via a file. feel free to delete this!
const exampleLoggerMiddleware = define.middleware((ctx) => {
  console.log(`${ctx.req.method} ${ctx.req.url}`);
  return ctx.next();
});
app.use(exampleLoggerMiddleware);

app.get("/image", async () => {
  const bytes = await Deno.readFile("./forest1.jpg");
  const img = sharp(bytes);
  const resized = await img.resize(250).toBuffer();
  return new Response(resized, {
    status: 200,
    headers: {
      "Content-Type": "image/jpeg",
    },
  });
});

// Include file-system based routes here
app.fsRoutes();
