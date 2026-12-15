# Guide

## How you get to camp

1. **Write the CAP High School Prize Exam** in April. It's three hours: 25 multiple-choice questions for 40% and three long problems for 60%.
2. **Place in the top 15 in Canada.** They're invited to the Canadian Physics Olympiad training camp at UBC in May. In 2025, 1028 students from 146 schools wrote the exam.
3. **At camp,** theory and lab exams choose five students for the International Physics Olympiad in July.

You need to be a Canadian citizen or permanent resident, in full-time high school or CÉGEP, and free for the whole IPhO. Invitations go out about two weeks after the exam.

Each province marks the multiple choice first. Papers go on to national marking if they're among the province's ten best or score above a cutoff on the multiple choice. No cutoff for camp is published. The targets on this site (20 or more on the multiple choice and two long problems nearly complete) are estimates.

Students who do well, miss camp and aren't graduating may be invited to an online Junior Physics Olympiad camp. It first ran in August 2025.

## Registering

- **Your physics teacher has to ask.** They email the [coordinator for your province](https://cap.ca/programs/recognitions/high-school-students/cegep-prize-exam/cap-hs-prize-exam/hs-exam-coordinators/) with their name and email, and the school's name and address.
- **Ask before winter break.** No 2027 deadline was posted when this was written in December 2026. In 2026, Saskatchewan's was March 23.
- **If your school won't run it,** ask the coordinator about another place to write. The University of Toronto has let students write there.
- Check [CAP's exam page](https://cap.ca/programs/recognitions/high-school-students/cegep-prize-exam/cap-hs-prize-exam/) in January for the real date, then set it below.

## A one-hour session

| Minutes | What |
|---|---|
| 10 | One hard problem from an older topic, without notes |
| 15 to 20 | New lesson, or straight to the problems if you pass its checks |
| 25 to 30 | Written problems on the new topic |
| 5 | Log what you missed and why |

- **Try for 10 to 15 minutes before opening a hint.** Then read only as much as you need to get moving again.
- **Go by mastery, not dates.** A lesson is passed with four checks and two written problems right. Move on early if you can.
- **After a miss,** close the solution and write your own version. Reading a solution feels like learning and mostly isn't.

## What to practise on

| Material | When |
|---|---|
| Checks and written problems in each lesson | While you learn the topic |
| Real CAP questions from 2012 to 2016, listed at the end of each lesson | After the written problems, or when a topic is weak |
| CAP 2017 and 2018 | Mixed practice in March |
| CAP 2019 | Baseline, this week |
| CAP 2022 and 2023 | Checkpoints in early March |
| CAP 2024, 2025 and 2026 | Full timed papers. Don't look at them before then |
| F=ma 2024 | Checkpoint after CCC |

Solutions before 2024 need a password from UBC. If you haven't heard back in a week, email again, and ask your teacher or provincial coordinator if that doesn't work.

## If you fall behind

- Missed one session: skip it, or make it up next week. Never make up more than one extra a week.
- Missed a whole week: do the checks for that week's lessons. Only study the ones you fail.
- Ahead, or have spare time in the winter break: do the week's extras, which are listed under each week in the plan.
- Short on time in March: protect the Saturday papers and the marking. Drop the mixed drills first.
- If you can't do every lesson, take them in this order: fields and circuits, waves and optics, photons and atoms, gases and processes, fluids, magnetism and induction, relativity, then rotation.

## The time plan

The lessons follow what CAP has asked. Across 12 past papers, mechanics made up about %%m%% of the multiple choice, electricity and magnetism %%e%%, waves and optics %%w%%, heat and gases %%t%%, modern physics %%q%%, fluids %%f%%, and rotation %%r%%. Rotation counts for more in the long problems. Mechanics gets few new lessons because it's mostly Physics 20, but it shows up in the warm-ups of most weeks.

<h2 id="sync-setup">Use it on more than one computer</h2>

Your progress is normally saved only in this browser. To continue on another computer, connect both of them to your GitHub account. The site then keeps your progress in one secret gist (a small file) that only you can change.

1. [Make a token on GitHub](https://github.com/settings/personal-access-tokens/new?name=CPhO%20sync&description=Lets%20the%20CPhO%20study%20site%20save%20progress%20in%20a%20gist&expires_in=240&gists=write). The form is already filled in. It should give access to **Gists** and nothing else. Scroll down, generate it and copy it.
2. Paste it here and connect.
3. On each other computer, open this page and do the same, with the same token or a new one.

<div id="syncbox" class="sheet ui"></div>

- **Let your browser save the token** like a password and it can fill it in for you next time.
- **Keep the token private.** Don't put it in a chat or in this repository. If it leaks, delete it on GitHub and make another. It can only reach your gists.
- **Other visitors can't touch your progress.** Everyone who opens this site has their own, in their own browser. A secret gist isn't listed anywhere, but anyone who has its exact link could read it.
- **On a shared or school computer,** use "Disconnect and erase this computer" when you're done.
- **Offline is fine.** Work is saved on the computer and merged the next time it's online. The timer and the light or dark setting stay separate on each computer.

<h2 id="settings">Settings and backup</h2>

<p class="ui"><label class="f" style="max-width:16rem">Exam date<input type="date" id="examdate"></label></p>
<p class="ui muted" id="examsay">April 7, 2027 is an estimate, based on the last four exams all falling on a Wednesday between April 5 and 10. If the real date is later, the plan adds spare weeks in February. If it's earlier, it removes the least important weeks.</p>

You can also save your progress as a file, as a backup or to move it by hand. The file never contains your sync token.

<p class="row ui"><button class="btn" id="export">Export progress</button> <label class="btn">Import progress<input type="file" id="import" accept="application/json,.json" class="sr"></label> <button class="btn no" id="reset">Delete all progress</button></p>
