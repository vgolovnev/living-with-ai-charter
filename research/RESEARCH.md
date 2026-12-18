# The 9,000 applications nobody saw

[Home](../README.md) · [The charter](../CHARTER.md) · [Who can reverse a decision?](../chapters/POWER.md)

**A worked thought experiment.** All numbers below are invented. The probabilities are calculated, not observed. No applicants, institutions or AI systems were tested.

A scholarship committee reads every application it receives. An automated screen sends it 1,000 of 10,000 submissions. The committee proudly reports that a person made every award. **Would you spend the next 100 checks on the files the committee saw, on those it never saw, or on one suspect batch?**

## What are we trying to find?

A timestamp error could keep an eligible applicant out of consideration. Our outcome is **restoring a fair chance before selection**, not predicting who would have won. The distinction matters: we can compare a timestamp with an original receipt. We cannot observe how an excluded student would have fared with a scholarship they never received.

Our question is narrower still: how often would a checking strategy find even one mistaken exclusion, giving the committee a reason to reopen a batch? Finding one is a warning, not a remedy.

## Two worlds with the same headline numbers

In both worlds 9,000 applications were excluded, 90 in error. The initial 1,000 are not a quota. The committee can consider up to 1,090 applications without displacing anyone. A particular upload route accounts for 900 exclusions. Before inspecting any files, a discrepancy in its time settings makes it a plausible place to look.

- **World A — one faulty route.** All 90 mistakes are in those 900 files.
- **World B — a misleading clue.** The same 90 mistakes are elsewhere. The 900 files from the suspect route are all correct.

Assume each check takes the same time, the reviewer can see the original receipt, and a checked error is always recognized. Each draw is uniform without replacement within the stated pool. For the split strategy the two draws are independent and use disjoint pools.

| Where the 100 checks go | Find at least one mistaken exclusion in A | In B |
| --- | ---: | ---: |
| Only the 1,000 files the committee saw | 0% | 0% |
| 100 across all 9,000 exclusions | 63.60% | 63.60% |
| 100 from the suspect 900 | >99.99% | 0% |
| 50 from the suspect 900 and 50 from the other 8,100 | 99.56% | 42.90% |

Zero in the first row is a consequence of what we asked. Rechecking accepted files can catch other errors. It cannot directly identify an applicant missing from that set under this design.

**There is no universal winner.** Following the clue looks excellent in A and misses every error in B. If the only goal is to do as well as possible in the worse of these two worlds, the uniform draw beats the other three options. If the clue is strong, spending some effort on it may be worth the loss of coverage elsewhere. We haven’t assigned a probability to either world.

## Run the calculation

With N files, K mistakes and n checks, the chance of seeing no mistakes is the number of all-correct samples divided by the number of possible samples: `C(N − K, n) / C(N, n)`. For disjoint pools, multiply their miss probabilities. Subtract from one for the chance of detection.

Run this in Python 3.8 or later. No downloads, files or personal data are needed.

```python
from fractions import Fraction
from math import comb

def miss(total, errors, checks):
    return Fraction(comb(total - errors, checks), comb(total, checks))

for world, inside in [("A", 90), ("B", 0)]:
    outside = 90 - inside
    strategies = {
        "committee": 1,
        "uniform": miss(9000, 90, 100),
        "targeted": miss(900, inside, 100),
        "split": miss(900, inside, 50) * miss(8100, outside, 50),
    }
    for name, p in strategies.items():
        print(world, name, f"{float(1 - p):.6%}")

print("Nine errors:", f"{float(1 - miss(9000, 9, 100)):.2%}")
```

## Finding a problem is different from fixing it

Consider the uniform draw. On average, 100 checks find **one** of the 90 errors. That is compatible with finding none about 36% of the time. If there are only nine errors instead of 90, the chance of finding even one falls to **9.57%**. A clean sample is weak grounds for turning away someone holding a contradictory receipt.

Now change the committee’s authority, leaving every probability unchanged.

- A reviewer can fix only the files they checked. On average, one of the 90 applicants gets back into consideration under uniform sampling.
- A reviewer can order a complete recheck of all 9,000 exclusions after one confirmed mistake. If that recheck is perfect and finishes in time, the expected number restored is about **57.24**: 90 times the unrounded detection probability. On a given run it is 90 or zero, never 57.24.

The second option can require thousands of additional checks. It is **not** a comparison at equal total cost. A committee with no time or money left after its sample cannot claim the second result. If a reliable correction can be applied to the entire batch cheaply, checking every receipt may beat sampling altogether.

## How to challenge the proposal

Our working proposal is to reserve some capacity for exclusions outside the suspected group, keep individual appeals open regardless of the sample, and budget for fixing errors before spending everything on detection.

A harder test would give each strategy the **same total staff time**, including appeals and corrections. Use fictional receipts with known errors. Include one batch with a shared fault, one with scattered errors, and one with no fault. Vary the time left before selection. Keep the answer key from the reviewers until scoring.

Count eligible applicants restored in time, new wrongful exclusions, delays imposed on other applicants, and staff minutes. Report results separately for each route. If the mixed approach restores fewer opportunities at the same cost without reducing other harms, we should change it. No such comparison has been run here.

## Where this fits

- [Alfrink and colleagues, *Contestable AI by Design*](https://doi.org/10.1007/s11023-022-09611-z) examine how people can intervene throughout an AI system’s life. Here the overlooked point of intervention is the shortlist.
- [Ben Green, *The Flaws of Policies Requiring Human Oversight of Government Algorithms*](https://arxiv.org/abs/2109.05067) questions whether assigning a person to supervise a system gives them the practical ability to do so. Here we vary the reviewer’s authority.
- [Lakkaraju and colleagues, *The Selective Labels Problem*](https://www.kdd.org/kdd2017/papers/view/the-selective-labels-problem-evaluating-algorithmic-predictions-in-the-pres) discuss outcomes we observe only after particular decisions. The receipt example deliberately chooses a narrower error we can verify independently.

We claim no new sampling method. Our contribution here is a small, reproducible comparison that separates **which files are visible**, **what a reviewer can detect** and **what a reviewer can repair**. The papers above did not test this example.

[Propose a counterexample](../CONTRIBUTING.md) · [Try the original scholarship case](../EXAMPLES.md#was-the-scholarship-application-late)

<!--
**ID:** LWAI-0004-EN
-->
