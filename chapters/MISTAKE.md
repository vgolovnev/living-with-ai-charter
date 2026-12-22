# The Price of a Mistake

[Home](../README.md) · [What we owe each other](../CHARTER.md#what-we-owe-each-other) · [Fair access](FAIRNESS.md) · [Sources and limits](../research/SOURCES.md#repairing-a-draw)

A musician gets a call: “You’re playing at the festival.” She turns down another show that night. A few days later, the phone rings again.

The festival’s AI left six eligible musicians off the list. **The people who got invitations did nothing wrong. Neither did the people who never had a chance.** What should the caller say?

## Eighteen musicians, six places

In this fictional festival, every eligible musician was promised an equal chance in a lottery. The organizers drew six names at random from the twelve on their list. All six accepted and began rehearsing. The other show is now out of reach.

The organizers can revise the result. They cannot move the festival, split performances or add places. All eighteen musicians can still play. Nobody agreed in advance on a way to fix a mistake.

Keeping the lineup would leave six people with no chance at all. Starting again with all eighteen would give everyone the same chance **now**, but four of the six people already invited would lose their places on average. Before taking either course, ask which part of the first draw we can still trust.

## How to repair the draw

Suppose an independent check confirms that the six omissions happened before the draw, that these are the only omissions and that every group of six among the twelve had the same chance. We would propose this correction:

1. Make **18 identical folded tickets**. Inside six, write one omitted name each. Leave twelve blank. A blank reserves a place for someone from the first draw; it carries no particular person’s name.
2. Mix thoroughly and draw **six tickets without replacement**. Each name drawn gets a place.
3. Count the blanks. Choose that many of the six original invitees uniformly at random, without replacement, in a separate, independent draw. They keep their places.

![One example: A and C come up with four blanks. Invitees 1, 3, 4 and 6 are picked to stay. The final lineup is A, C, 1, 3, 4 and 6.](../assets/repair-draw.svg)

Two new names are an example, **not a quota**. All six tickets could be blank, or all six could carry names. In either case there is no further choice to make.

## Equal chances at what point?

Imagine you were in the first draw and lost. You might ask, “You made a mistake. Why are those of us who lost the only ones with no chance now?”

That objection is right about the odds. Here is each musician’s chance **once the first result is known**, before any correction:

| What happened to you? | Start again | Repair the draw |
| --- | ---: | ---: |
| You were invited | 1 in 3 | 2 in 3 |
| You entered the draw but lost | 1 in 3 | 0 |
| Your name was left out | 1 in 3 | 1 in 3 |

We would keep the fair comparison among the first twelve. Before their draw, each had a one-in-two chance of an invitation. On average, four of the six tickets drawn will be blank, because twelve of the eighteen are blank. Each invitation therefore has a four-in-six chance of surviving the correction. Together that gives each of the twelve **½ × ⅔ = ⅓**, the same starting chance as each omitted musician.

This argument assumes we would use the same correction **whoever won**. Choosing a method after seeing whose place it saves could turn a repair into favoritism. The organizers should explain the proposal, hear objections from all three groups and let someone independent check the rule before drawing another ticket.

If the festival had promised a single draw with all eighteen names together, we would start again. So would we if we could not verify the first draw. Even with sound arithmetic, someone might reasonably insist that a faulty process exhausted the organizers’ authority to rely on it.

## Why not simply give two places to the missing six?

Picking exactly two omitted musicians and four invitees at random would give the same individual odds. Yet a lineup with three omitted musicians would be impossible. We would preserve the same chance for **every possible lineup**. That goes beyond equal individual odds. A cap of two would let a filing error permanently limit how many of the omitted musicians could play together.

Here is a way to check **every lineup**. Think of a fair draw from all eighteen, but cover the names of the original twelve. You see exactly what comes out of our ticket bowl: some new names and some blanks. If there are four blanks, the covered names would be a uniformly random four of the original twelve.

Now pick six of those twelve at random, then four of those six at random. Before either step, no group of four is favored over any other. The same reasoning works for any number of blanks. So, viewed from before the first draw, each of the **18,564 possible lineups** has probability 1 in 18,564. This reproduces the distribution, not the unknowable names a different draw would have produced.

## Two withdrawals instead of four, on average

Each omitted musician has a one-in-three chance. That means two newcomers on average. Each needs a place, so any method that gives those six that chance must withdraw **at least two invitations on average**. This method withdraws exactly as many invitations as newcomers arrive. A fresh draw also lets previously unsuccessful musicians replace invitees, bringing the average to four.

In fact, **any** remedy giving everyone a one-in-three chance now keeps just 6 × ⅓ = 2 of the invitees on average. Saving two more invitations means giving up that form of equality. [Check the calculation](../research/RESEARCH.md#check-the-festival-draw).

That is a minimum for **withdrawn invitations**, not for suffering. The musician who declined another show still has a one-in-three chance of losing both performances. Guaranteeing her a place would change the rule for everyone else. Her loss deserves a separate answer.

## What the caller still owes

“We left six eligible people out. You did nothing wrong. Before we decide what happens to your place, here is how you can challenge our proposed correction. What have you already had to give up?”

We would ask the organizers to do five things:

1. **Restore the missing chance.** A gift cannot substitute for a place in the draw while a fair correction is still possible.
2. **Avoid further harm.** Among equally fair remedies, prefer the one that disrupts fewer lives. Check whether one person would bear an exceptional loss.
3. **Keep only what deserves trust.** Verify the list against the applications and the draw against the rules. Nobody should have to prove their decency by volunteering to give up a place.
4. **Bear the cost of the mistake.** Apologize to all eighteen. Invite everyone to report losses privately, including people who keep their places. Cover reasonable wasted expenses and discuss compensation for the lost show separately. Never make payment conditional on silence. An apology cannot bring it back.
5. **Tell the people affected.** Sparing someone disappointment is no excuse for saying they lost a draw they never entered. Publish the error and the remedy without publishing private losses. Offer a free independent review that can change the result before the festival.

The festival director owes that answer even if a contractor supplied the AI. A second system could compare the application receipts with the draw list. Asking two systems to check the same incomplete list would repeat [the bus panel’s mistake](DECISIONS.md#round-two-what-could-change-our-minds). Before the next draw, reconcile every application with a confirmed entry or an explained exclusion. Give people time to challenge the list **before** anyone turns down another job.

**Which promise would you protect first: the original chance, a fresh equal chance today, or an invitation someone relied on?** [Challenge our answer](../CONTRIBUTING.md) or [check the reasoning behind it](../research/SOURCES.md#repairing-a-draw).

<!--
**ID:** LWAI-0023-EN
-->
