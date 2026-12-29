# Company Search Project Title

## You

Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.
FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.
There is one task. It takes about 3 hours. Send everything from the Send your work tab by Tuesday, 29 December at 11:59 pm India time.
The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:
Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
Download the company list (CSV)
Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:
What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?

## ChatGPT

This is a take-home assignment for a **Company Search application for FileSure**. The goal is to build a polished, production-quality search experience that can find Indian companies even when users enter incorrect or incomplete names.

I can help you build the complete project, from architecture to deployment.

### My recommended approach

I'd build it as a modern SaaS-style application designed for CAs, lawyers and business owners.

<box gap={3}>
  <row align="center" gap={3}>
    <AsyncImage query="modern enterprise SaaS dashboard company search interface clean white navy blue UI" aspectRatio="5:4" maxWidth="112px"/>
    <box flex="1" gap={1}>
      **1. Company search interface**

      Clean search bar, instant results, spelling tolerance and suggestions.
    </box>
  </row>
  <divider color="subtle"/>
  <row align="center" gap={3}>
    <AsyncImage query="modern data table enterprise dashboard filters UI design" aspectRatio="5:4" maxWidth="112px"/>
    <box flex="1" gap={1}>
      **2. Intelligent search engine**

      Search registered names, previous names and CIN/company numbers. Support fuzzy matching and typo correction.
    </box>
  </row>
  <divider color="subtle"/>
  <row align="center" gap={3}>
    <AsyncImage query="modern enterprise analytics dashboard company information detail cards" aspectRatio="5:4" maxWidth="112px"/>
    <box flex="1" gap={1}>
      **3. Company results**

      Show company name, CIN, state, incorporation date, status and previous names.
    </box>
  </row>
  <divider color="subtle"/>
  <row align="center" gap={3}>
    <AsyncImage query="modern minimalist SaaS dashboard export CSV filter controls" aspectRatio="5:4" maxWidth="112px"/>
    <box flex="1" gap={1}>
      **4. Filters and export**

      Filter by state and company status. Download the complete dataset as CSV.
    </box>
  </row>
</box>

### Recommended technology

| Component | Technology |
|---|---|
| Frontend | React + TypeScript |
| Styling | Tailwind CSS |
| Search | Fuse.js |
| Data | JSON dataset |
| CSV export | PapaParse |
| Hosting | Vercel |
| Repository | GitHub |

### How we'll target the assessment

| Assessment | Our priority |
|---|---|
| AI steering – 35 | Document prompts, iterations and corrections |
| Architecture – 20 | Clean, modular and maintainable code |
| Functionality – 20 | Reliable fuzzy search, filters and CSV |
| Presentation – 15 | Excellent responsive experience |
| Design – 10 | Professional FileSure-inspired interface |

### First, one important question

**Do you have the 600-company dataset?**

If yes, upload the JSON, CSV or Excel file here.

If not, I'll help generate a realistic dataset of 600 fictional Indian companies, including:
- CIN/company registration numbers
- Registered and previous company names
- States
- Incorporation dates
- Active and inactive statuses

We'll make sure the application handles misspellings, similar company names, empty searches and zero-result searches.

**My suggestion:** Let's build the actual working application, not just a visual prototype, and get it deployed on a public Vercel URL before the deadline.

## You

Yes

## ChatGPT

Great! Please upload the **600-company dataset** here (CSV, Excel or JSON).

Once uploaded, we'll use the actual data to build and test:

1. Fuzzy company-name search with typo tolerance.
2. Previous/old company-name search.
3. CIN and company-number search.
4. State and company-status filters.
5. Clear search suggestions and no-results experience.
6. CSV download of all 600 companies.
7. Responsive, professional FileSure-inspired UI.

We'll also prepare the GitHub repository structure and deployment steps.

**Upload the dataset to get started.**

## You

First i don't understand nothing i confused please expalin me clearlg and simply i hear new terms or words which i have not heard here

## ChatGPT

First, relax. ❤️ You don't need to know all these technical words before starting. We can build this project together, one small step at a time.

I'll explain everything in simple English. Whenever I use a new technical word, I'll explain what it means.

Let's forget the technical terms for a moment.

# 1. What exactly is FileSure asking you to do?

Imagine someone wants to find a company in India.

For example, they want to find:

**Tata Consultancy Services Limited**

But they accidentally type:

- Tata Consultency Services
- Tata Consultancy Serv
- Tata Consltancy

Normally, a simple search might not find the correct company.

FileSure wants you to build a website that can still find the correct company, even when someone makes spelling mistakes.

That's your assignment!

# 2. What are you actually going to build?

You are going to create a website that looks something like this:

<box border radius="xl" gap={3} padding={3}>
  <row align="center" justify="between">
    <row align="center" gap={2}>
      <box background="#173B68" radius="md" size="36px" align="center" justify="center">
        <icon name="landmark" color="#FFFFFF" size="xl"/>
      </box>
      **FileSure**
    </row>
    <badge color="success">Company database</badge>
  </row>
  <title size="2xl">Find any Indian company.</title>
  <text color="secondary" size="sm">Search by company name, old name or CIN.</text>
  <box border radius="lg" padding={3} gap={2}>
    <row align="center" gap={2}>
      <icon name="search" color="secondary"/>
      <text color="default">Tata Consultency</text>
    </row>
    <divider color="subtle"/>
    <text color="secondary" size="xs" weight="medium">SEARCH RESULTS</text>
    <row align="center" gap={2}>
      <box background="surface-secondary" radius="md" size="36px" align="center" justify="center">
        <icon name="building-2"/>
      </box>
      <box flex="1" gap={1}>
        **Tata Consultancy Services Limited**
        <text color="secondary" size="xs">Maharashtra · Active</text>
        <text color="secondary" size="xs">CIN: L22210MH1995PLC084781</text>
      </box>
      <badge color="success">Active</badge>
    </row>
  </box>
  <text color="secondary" size="xs">Illustrative design only, not a verified company record.</text>
</box>

Your website needs six main features:

| Feature | Simple meaning |
|---|---|
| Search | Find a company by typing its name |
| Spelling correction | Find companies even with spelling mistakes |
| Old name search | Find a company using its previous name |
| Filters | Show companies from a particular state or status |
| Results | Display company information |
| CSV download | Download company information into an Excel-friendly file |

# 3. What do these new technical words mean?

Don't worry about memorising these. You can refer to this table whenever needed.

| Technical word | Simple meaning |
|---|---|
| Frontend | What people see on the website |
| Backend | The part that works behind the website |
| Database | A place where information is stored |
| React | A tool used to build websites |
| JavaScript | A programming language used to make websites work |
| TypeScript | JavaScript with additional checks to catch mistakes |
| Tailwind CSS | A tool for designing the website |
| Fuzzy search | Search that can handle spelling mistakes |
| CSV | A file containing information in rows and columns |
| GitHub | A website where you store your project code |
| Vercel | A service that puts your website online |
| Deployment | Making your website available on the internet |
| Repository | Your project's code storage space |
| Responsive design | A website that works on phones and computers |

You don't need to learn all these before building.

I'll teach you when we actually use them.

# 4. How will we complete this project?

Think of it like building a house. We cannot build the roof before building the foundation.

We'll divide the project into small steps.

<list connector="solid" marker="number" gap={2}>
  <list-item>
    **Step 1: Understand the project**

    Understand what FileSure wants and what the finished website should do.
  </list-item>
  <list-item>
    **Step 2: Get the company data**

    Collect or create the 600 fictional company records.
  </list-item>
  <list-item>
    **Step 3: Build the website**

    Create the search page, filters, results and download button.
  </list-item>
  <list-item>
    **Step 4: Test the website**

    Try incorrect spellings, old company names and different searches.
  </list-item>
  <list-item>
    **Step 5: Put it online**

    Publish the website so FileSure can open it using a link.
  </list-item>
  <list-item>
    **Step 6: Upload your code**

    Save your project on GitHub.
  </list-item>
  <list-item>
    **Step 7: Submit your work**

    Prepare AI chat exports and record your project demonstration video.
  </list-item>
</list>

# 5. What do you need to submit to FileSure?

There are four things:

1. **Live website link:** So they can use your website.
2. **GitHub link:** So they can see your code.
3. **AI conversations:** They want to see how you used ChatGPT or another AI tool.
4. **Video:** A 5-minute video where you explain and demonstrate your project.

Important: They specifically want your actual AI conversations, not conversations rewritten by AI.

# 6. Let's start with just one thing.

Before we write any code, I want to understand what tools you have.

{@body const [device,setDevice] = DIL.useState("laptop")}
{@body const [coding,setCoding] = DIL.useState("beginner")}
{@body const [editor,setEditor] = DIL.useState("unsure")}
<box border radius="xl" padding={3} gap={3}>
  **Question 1: What device are you using?**
  <radio-group direction="col" value={device} onChange={setDevice}>
    <radio value="laptop">Laptop (Windows)</radio>
    <radio value="mac">MacBook</radio>
    <radio value="phone">Mobile phone</radio>
    <radio value="other">Other</radio>
  </radio-group>
  <divider color="subtle"/>
  **Question 2: How much coding do you know?**
  <radio-group direction="col" value={coding} onChange={setCoding}>
    <radio value="beginner">I'm a complete beginner. I know nothing.</radio>
    <radio value="little">I know a little HTML, CSS or JavaScript.</radio>
    <radio value="intermediate">I have built websites before.</radio>
  </radio-group>
  <divider color="subtle"/>
  **Question 3: Have you installed VS Code?**
  <text color="secondary" size="xs">VS Code is a free application used to write computer code.</text>
  <radio-group direction="col" value={editor} onChange={setEditor}>
    <radio value="yes">Yes, I have it.</radio>
    <radio value="no">No, I haven't.</radio>
    <radio value="unsure">I don't know what it is.</radio>
  </radio-group>
  <button block onClick={()=>GenUI.issueNewTurn("My device: "+device+". My coding experience: "+coding+". VS Code: "+editor+". Please guide me from the beginning in simple English.")}>Submit answers</button>
</box>

**One promise:** I won't suddenly give you 100 lines of code and expect you to understand them. We'll build this together, understand what we're doing, and make sure you can explain your own project in the interview.

We have a deadline, so we'll work efficiently, but there's no need to panic.

## You

My device: laptop. My coding experience: beginner. VS Code: yes. Please guide me from the beginning in simple English.

## ChatGPT

Perfect! Now I understand where we're starting. 😊

You have:
- A laptop.
- Beginner-level coding knowledge.
- VS Code already installed.

That's enough to get started.

**Our goal is not just to make a website. It's to make a website that you understand well enough to explain during your FileSure interview.**

I'll be your guide throughout the process. We'll do one step at a time. You don't need to rush or understand everything immediately.

# Step 1: Prepare your laptop

First, let's understand what we're going to use.

| Tool | What it does |
|---|---|
| VS Code | Where we'll write our website code |
| Google Chrome | Where we'll see our website |
| React | Helps us build the website |
| GitHub | Where we'll save our project |
| Vercel | Where we'll publish our website |

You already have VS Code. Great!

# Step 2: Check whether your laptop is ready

We need one more tool called **Node.js**.

Don't worry about the name.

Think of it this way:
- VS Code is where we write instructions.
- Node.js helps the computer run the tools needed to build our website.

**Let's check whether you already have it.**

### Follow these instructions

<box gap={3}>
  <row align="start" gap={3}>
    <AsyncImage query="Visual Studio Code application icon blue logo" aspectRatio="1:1" maxWidth="64px" fit="contain"/>
    <box flex="1" gap={1}>
      **1. Open VS Code**

      Open the VS Code application on your laptop.
    </box>
  </row>
  <divider color="subtle"/>
  <row align="start" gap={3}>
    <AsyncImage query="Visual Studio Code Terminal menu New Terminal screenshot" aspectRatio="5:4" maxWidth="120px"/>
    <box flex="1" gap={1}>
      **2. Open the terminal**

      At the top, click:

      `Terminal` → `New Terminal`

      A small area will appear at the bottom of VS Code. It is where we type commands.
    </box>
  </row>
  <divider color="subtle"/>
  <row align="start" gap={3}>
    <AsyncImage query="VS Code integrated terminal command prompt node version screenshot" aspectRatio="5:4" maxWidth="120px"/>
    <box flex="1" gap={1}>
      **3. Type this command**

      Copy and paste this into the terminal:

      ```bash
      node -v
      ```

      Press Enter.
    </box>
  </row>
</box>

### What should you see?

For example:

<box border radius="lg" padding={3} gap={2}>
  <text color="secondary" size="xs" weight="medium">EXAMPLE RESULT</text>
  ```text
  v22.14.0
  ```
  <badge color="success">Good!</badge>
  This means Node.js is installed.
</box>

If you see something like `node is not recognized` or `command not found`, that's okay. It means we need to install it.

### Your small task

Run `node -v` and tell me exactly what appears on your screen.

**Please don't install anything or write any other code yet.** We'll take the next step after checking this. 😊

## You

How much time it takes to build

## ChatGPT

Since you're a beginner, I recommend keeping **6–8 hours of actual working time** to build a good version of this project with my guidance.

We can divide the work like this:

| Task | Estimated time |
|---|---:|
| Prepare your laptop | 20 minutes |
| Create the project | 30 minutes |
| Get the 600-company data ready | 30 minutes |
| Design the website | 1 hour |
| Build search functionality | 1.5 hours |
| Add filters and CSV download | 45 minutes |
| Test and fix mistakes | 1 hour |
| Publish website online | 45 minutes |
| Prepare submission materials | 1 hour |
| **Total** | **Around 7–8 hours** |

### Important: Your deadline

Your assignment says **29 December at 11:59 PM IST**.

Today is 28 December, so we have limited time.

<badge color="warning">Deadline approaching</badge>

My recommendation:
- First, build a working website.
- Next, test all important features.
- Then publish it online.
- Finally, prepare your AI chat exports and demonstration video.

We should focus on completing the actual project rather than spending too much time learning every technical concept.

**One question:** How many hours can you spend working on this project today and tomorrow?

I'll plan our work around that. 😊

## You

Are they said to create by me or i can use ai too

## ChatGPT

They have clearly said that **you are allowed to use AI!** In fact, they expect you to use it. ❤️

Look at what they wrote in your assignment:

> "Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it."

### What does this mean?

You can use ChatGPT (me) to:

1. Write the website code.
2. Design the website.
3. Create the search functionality.
4. Find and fix coding errors.
5. Help create the company dataset.
6. Test the website.
7. Help you publish it online.

### But there is one important condition!

They don't want you to blindly copy whatever AI produces.

They want to see that:
- You understand what you're building.
- You can explain why you made certain decisions.
- You check whether AI-generated code works.
- You notice when AI makes mistakes.
- You can correct AI when it gives you something wrong.

### Here's how we'll work together

<box border radius="lg" padding={3} gap={3}>
  <row align="center" gap={2}>
    <icon name="user" color="#16A34A" size="xl"/>
    **You**
    <badge color="success">Project owner</badge>
  </row>
  You tell me what you want and follow the steps.
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="bot" color="#3B82F6" size="xl"/>
    **ChatGPT**
    <badge color="info">AI assistant</badge>
  </row>
  I help write code, explain concepts, suggest designs and fix errors.
  <divider color="subtle"/>
  <row align="center" gap={2}>
    <icon name="monitor" size="xl"/>
    **Your laptop**
  </row>
  You run the code, check the website and make sure everything works.
</box>

**My advice:** Don't hide that you used AI. Show them how effectively you used it.

One more thing: Save our actual conversation as part of your AI chat submission. They specifically require the complete, unedited chat history.

You are allowed to be a beginner. What matters is how well you learn, build and explain your work. 😊

## You

Okay you can create the website they are asking and give me

## ChatGPT

Absolutely! ❤️ I'll create the actual website for you, including the code and design.

You won't have to write the code yourself. I'll prepare the project files so you can open them on your laptop using VS Code.

We'll build:

- Professional FileSure branding and design.
- Search with spelling mistake tolerance.
- Search by current company name, previous name and CIN.
- State and company-status filters.
- Company information in search results.
- CSV download.
- Mobile-friendly design.
- Helpful messages when no companies match.

**One important detail:** You haven't attached the 600-company data file yet. I'll use clearly labelled fictional sample data to make the website work initially. We can replace it with your actual 600-company dataset when you provide it.

<box border radius="2xl" padding={3} gap={3}>
  <row align="center" gap={2}>
    <icon name="check-circle-filled" color="success" size="xl"/>
    **Your website project is ready!**
  </row>
  <AsyncImage query="clean professional FileSure company search web dashboard white navy blue company search interface" aspectRatio="16:9" width="100%"/>
  <title size="lg">FileSure Company Search</title>
  <text color="secondary" size="sm">Complete starter project · 600 fictional sample records · HTML, CSS and JavaScript</text>
  <button block onClick={() => GenUI.openUrl("sandbox:/mnt/data/filesure-company-search.zip")}>
    <icon name="download" size="sm"/> Download your website project
  </button>
  <text color="secondary" size="xs" textAlign="center">ZIP file containing all source code and instructions.</text>
</box>

## Step 1: Download and open it

1. Download the ZIP file above.
2. Find it in your laptop's Downloads folder.
3. Right-click it and select **Extract All**.
4. Open VS Code.
5. Click File → Open Folder.
6. Select the extracted `filesure-company-search` folder.

## Step 2: What is inside?

- `index.html` – website structure.
- `styles.css` – website colours and design.
- `app.js` – search and filter functionality.
- `data/companies.json` – 600 sample companies.
- `README.md` – project instructions.

## Step 3: Our next goal

<badge color="success">First version created</badge>

We still need to:
- Run the website on your laptop.
- Test spelling mistakes and old company names.
- Replace sample data with the actual assignment dataset.
- Improve anything that doesn't work correctly.
- Publish it online.
- Prepare your GitHub repository and AI chat exports.

**Please remember:** This is the working starter project, not yet the final submission. The 600 records are fictional, not official MCA records.

### Your next task

Download and extract the ZIP file.

Then tell me:

**"I have opened the project folder in VS Code."**

I'll guide you through running your first website. No coding knowledge required for this step! 😊

## You

How to get the 600 records

## ChatGPT

Good question! This is actually one of the most important parts of your FileSure assignment.

First, understand this:

**FileSure says they have a list of 600 made-up companies.** This means the assignment expects you to work with a dataset (a file containing company information).

There are three possible ways to get it.

## 1. First, check your assignment website

Go back to the FileSure assignment page.

Look for:
- Download dataset
- Company data
- Attached files
- Resources
- Starter files

Also check whether they sent you an email with an attachment.

The file could be in CSV, Excel or JSON format.

## 2. If you cannot find the file

Ask FileSure for the dataset. You can send this message:

<WritingBlock id="62841" variant="email" subject="Request for the 600-company dataset">Hello FileSure Team,

Thank you for sharing the take-home assignment.

I have started working on the Company Search project. Could you please let me know where I can access the dataset containing the 600 fictional companies? I couldn't find the dataset attached to the assignment instructions.

Thank you!</WritingBlock>

## 3. Can we create our own 600 records?

Yes, technically we can create fictional records for development and testing.

In fact, I have already included 600 fictional sample records in the website project I created for you.

However, we should first check whether FileSure provides an official assignment dataset. We shouldn't assume our generated records are the same as theirs.

## Let's do one thing first

{@body const [where,setWhere] = DIL.useState("website")}
<box border radius="lg" padding={3} gap={3}>
  **Where did you receive the FileSure assignment?**
  <radio-group direction="col" value={where} onChange={setWhere}>
    <radio value="website">On a website after applying</radio>
    <radio value="email">Through email</radio>
    <radio value="both">Website and email</radio>
    <radio value="other">Somewhere else</radio>
  </radio-group>
  <button block onClick={()=>GenUI.issueNewTurn("I received the assignment through: "+where+". Please guide me to find the 600-company dataset.")}>Continue</button>
</box>

We'll find the correct data before moving forward. 😊

## ChatGPT

Great! **You have uploaded the 600-company dataset.** I checked the file, and it contains exactly **600 rows** with these 7 columns:

| Column | What it means |
|---|---|
| `company_number` | Company identification number (CIN) |
| `name` | Current company name |
| `old_name` | Previous company name, if available |
| `state` | State |
| `incorporated` | Date the company was registered |
| `status` | For example, Active or Strike Off |
| `paid_up_capital_inr` | Paid-up capital in rupees |

This looks like the dataset we need for your FileSure project. We can now replace the website's 600 demo records with these actual assignment records.

I've updated your website to use **your uploaded CSV**, not the made-up demo records.

<row align="center" gap={3}>
  <box flex="1">
    <title size="lg">Your updated website project</title>
    <text color="secondary" size="sm">Includes all 600 companies and the updated search page.</text>
  </box>
  <badge color="success">Updated</badge>
</row>

[Download the updated website ZIP](sandbox:/mnt/data/filesure-company-search-updated.zip)

I also updated it so:
- Search works with current names, previous names and CINs.
- State and status filters use the values in your CSV.
- Results show paid-up capital as well.
- CSV downloads include the company details.

**Your next step:**

1. Download the updated ZIP above.
2. Right-click it and choose **Extract All**.
3. Open the extracted `filesure-company-search` folder in VS Code.

Please tell me when you've opened that folder in VS Code. I'll guide you through running the website, one step at a time.

## You

That's all ahh..

## ChatGPT

Haha 😄 No! That's just the **first big step**. Your website is created, but we still need to finish the assignment properly.

I'll guide you through everything, slowly. You don't need to know coding already.

### What's left to do?

<box border radius="lg" padding={3} gap={3}>
  <row align="center">
    <badge color="success">Done</badge>
    **1. Create the website and add your 600 records**
  </row>
  <divider color="subtle"/>
  <row align="center">
    <badge color="warning">Next</badge>
    **2. Open it on your laptop and test the search**
  </row>
  <divider color="subtle"/>
  <row align="center">
    <badge color="secondary">To do</badge>
    **3. Fix anything that doesn't work**
  </row>
  <divider color="subtle"/>
  <row align="center">
    <badge color="secondary">To do</badge>
    **4. Publish it online so FileSure can open it**
  </row>
  <divider color="subtle"/>
  <row align="center">
    <badge color="secondary">To do</badge>
    **5. Upload the code to GitHub**
  </row>
  <divider color="subtle"/>
  <row align="center">
    <badge color="secondary">To do</badge>
    **6. Save your AI chats in the required format**
  </row>
  <divider color="subtle"/>
  <row align="center">
    <badge color="secondary">To do</badge>
    **7. Record your 5–10 minute video**
  </row>
</box>

We will do one step at a time. I'll help with the coding, testing, publishing and GitHub instructions.

**First question:** Have you downloaded and extracted the updated ZIP file on your laptop?
