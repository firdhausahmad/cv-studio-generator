# Add OpenAI feedback to CV Studio V22

Use this update with an existing V22 GitHub project hosted on Vercel. It works with the separated and hybrid packages. The AI feature runs on the deployed site. An HTML file opened directly from your computer, GitHub Pages or VS Code Live Server alone cannot run the Vercel function.

## What stays local

V22 continues to calculate the live assessment scores. The optional AI review gives 11 written observations and suggested edits. It leaves the CV, scores and employment dates unchanged. The output is writing guidance. Verify all recommendations yourself.

| Framework | AI checks |
|---|---|
| Heuristic Evaluation | Visibility of information, consistency and standards, error prevention |
| UX Laws Assessment | Law of Proximity, Miller’s Law and chunking, Serial Position Effect |
| FIRST Principles | Fast, Intuitive, Reliable, Simple, Tailored |

The AI reads plain text. Page layout, colours and PDF appearance still need visual inspection. AI comments are separate from the existing download report and activity log. Changing the CV or role invalidates the current comments.

## 1. Prepare a private test

Your original V22 project can display personal contact and employment details to anyone with access to the site. Check that the deployment is private or replace the embedded sample in your existing JavaScript and any standalone pages before public release. The private review code controls paid review requests only.

Open your [OpenAI API billing settings](https://platform.openai.com/settings/organization/billing/overview) and check the correct organisation has API credit or billing enabled. API billing is separate from a ChatGPT subscription. Create a project key on the [OpenAI API keys page](https://platform.openai.com/api-keys). Keep it in a password manager. The project needs access to the Responses API and the chosen model, gpt-5.4-mini.

Create a **second secret** with a password manager for your private review code. A random 32-character mix of letters and digits is a good choice. The code accepts 20 to 128 printable ASCII characters without spaces and cannot start with sk-. Use a unique code that you have never used elsewhere.

## 2. Set up Vercel

Open your existing project in the [Vercel dashboard](https://vercel.com/dashboard). In **Settings → Environment Variables**, add both entries below. Choose the environment you plan to test. Use Preview only on trusted branches and Production for the live version. Mark the variables as sensitive where available.

| Variable | What you enter |
|---|---|
| `OPENAI_API_KEY` | The OpenAI project key. This belongs only on the server. |
| `CV_REVIEW_CODE` | Your separate random review code. You will enter this in CV Studio. |

Save both values before deploying. Never commit either secret to GitHub. Never paste your API key into the CV form or a chat. Changes to Vercel variables take effect on a new deployment.

## 3. Upload the two files

Extract the update ZIP. Open the folder in your existing GitHub repository that contains V22’s main `index.html`. It should be the Vercel project root. Compare any local HTML edits before replacing the page.

| Path | Action |
|---|---|
| `index.html` | Replace the existing V22 page with the included page. The preview and access-code controls are included. |
| `api/assess.mjs` | Add the new server function inside an `api` folder alongside `index.html`. |

Keep `js/app.js`, `css/styles.css` and your other V22 files. If you have already created another handler at the same route, reconcile the two implementations before deployment.

In GitHub, choose **Add file → Upload files**. Drag the extracted `index.html` and the entire `api` folder into the upload. Check the paths, then commit. A suitable commit message is `Connect V22 CV review to OpenAI through Vercel`.

Check **Deployments** in Vercel for the new build. If the variables were set after that deployment started, redeploy. The update uses a native Vercel Node.js function with built-in fetch and requires no npm installation. The existing standalone HTML copy will stay at its previous version unless you rebuild it. Use the site's root URL to test.

## 4. Run one test

1. Open the HTTPS deployment. On mobile choose **Assessment**. On desktop use the right column.
2. Find **AI content review**. Enter a target such as Senior Product Designer.
3. Choose **Preview text for AI review**. For your first test, replace the review copy with this fictional text.

   > Product Designer at Example Studio. Mapped the customer journey for a utility app, interviewed customers about confusing payment steps and tested a revised payment flow with the product team.

4. Inspect both fields. The preview omits the first name heading and built-in contact block, and masks common email addresses, web links and long numbers. These checks can miss private details or remove legitimate numbers. Review both fields manually.
5. Enter your private **review code**, tick the consent box and select **Evaluate with AI**. A successful request uses your OpenAI API account and may incur charges.
6. Open each of the three feedback sections. You should see 3 heuristic, 3 UX law and 5 FIRST findings. The original local percentages should stay unchanged.

## If something goes wrong

| Symptom | Check |
|---|---|
| The preview button is missing | Open the new root page, refresh it and confirm the correct branch deployed. |
| Review service unavailable or 404 | Check that `api/assess.mjs` is in the Vercel project root’s `api` folder, and that the function is present in the deployment. |
| Opening the API URL directly returns 405 | Expected for a browser GET. Submit a review through the application using POST. |
| Review code rejected | Check the separate code and the Vercel environment for the current URL. |
| AI is not configured | Check both variable names, the review code format and the deployment date. |
| Model or key error | Verify project key permissions and access to gpt-5.4-mini. |
| Rate or usage limit | Wait before retrying, then check API usage, limits and billing. |
| Incomplete or timed-out review | Try a shorter review copy. The function accepts up to 24,000 CV characters and 6,000 target characters. |

## Data and cost controls

The review code goes to your server for verification. The function sends the reviewed CV and target to OpenAI with editorial instructions. It uses structured responses and sets `store: false`. The function has no database and does not intentionally log request bodies. OpenAI’s standard abuse monitoring can still retain content for up to 30 days, subject to its data controls and exceptions.

The private code is for owner use. The function limits authenticated calls to five per minute and two concurrent calls **per running instance**. Instances can restart or scale independently. For a wider public rollout add user authentication, shared quotas, rate limiting and cost monitoring before granting access. Never expose a shared passcode in frontend source. Rotate both secrets separately if compromised.

## Official references

- [OpenAI API quickstart](https://developers.openai.com/api/docs/quickstart)
- [OpenAI API key safety](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)
- [OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data)
- [OpenAI structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Vercel Node.js functions](https://vercel.com/docs/functions/runtimes/node-js)
- [Vercel environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables)
- [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
