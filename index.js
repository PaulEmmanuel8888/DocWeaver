import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

dotenv.config();
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// API Test
import { OpenRouter } from "@openrouter/sdk";

const openrouter = new OpenRouter({
  apiKey: process.env.API_KEY,
});

async function callAI(topic) {
  const stream = await openrouter.chat.send({
    chatGenerationParams: {
      model: "openrouter/aurora-alpha",
      messages: [
        {
          role: "user",
          content: `Generate an article on this topic: ${topic}

            Follow EXACTLY this structure and formatting rules:

            Use the tags #TITLE, #INTRO, #HEADING, and #CONCLUSION

            Each section must start on a new line

            Do NOT use markdown, bullets, or asterisks

            Write at least 200 words

            Make headings descriptive but short
            `,
        },
      ],
      stream: true,
    },
  });

  let response = "";

  for await (const chunk of stream) {
    const content = chunk.choices?.[0]?.delta?.content;

    if (content) {
      response += content;
    }

    if (chunk.usage) {
      console.log("\nReasoning tokens:", chunk.usage.reasoningTokens);
    }
  }

  return response;
}
let lastArticle = null;
app.get("/", (req, res) => {
  try {
  } catch (error) {
    console.log("An error occurred: ", error);
  }
  res.render("index", { article: lastArticle });
});

app.post("/submit", async (req, res) => {
  const title = req.body.title;
  const response = await callAI(title);

  lastArticle = response;

  res.redirect("/");
});

app.listen(PORT, (req, res) => {
  console.log(`Server running successfully at port ${3000}`);
});
