=== s1
title: Dimensions, scaling and estimates
goal: Get answers, or eliminate wrong ones, without solving the problem.
read: 11
---
About 6% of the multiple choice needs no formulas at all: geometry, scaling, units, rough numbers and common sense. The same skills also rescue you on questions you can't solve.

### Units decide

Write every quantity in kg, m, s, A and K. An answer choice with the wrong units is wrong, whatever else the question says. Useful ones:

$$[\text{N}]=\text{kg·m/s}^2,\quad[\text{J}]=\text{kg·m}^2/\text{s}^2,\quad[\gamma]=\text{kg/s}^2,\quad[\hbar]=\text{J·s},\quad\left[\frac{e^2}{4\pi\varepsilon_0}\right]=\text{J·m}$$

If a quantity can depend on only a few others, units usually fix the formula up to a number near 1.

### Limits

Before computing, push each variable to an extreme and ask what must happen. If one mass becomes huge, or the angle goes to 0° or 90°, or friction vanishes, does each choice behave? Two limits often leave one option standing.

### Scaling

Write only the powers. If everything in an object doubles in size:

| Quantity | Factor |
|---|---|
| Length | 2 |
| Surface area, cross-section, strength | 4 |
| Volume, mass, weight | 8 |
| Stress from its own weight | 2 |

Small things are dominated by surface effects and large ones by volume effects. That's why insects can hang from ceilings and elephants need thick legs.

### Estimating

1. Break the quantity into factors you can guess.
2. Guess each to one significant figure.
3. Keep powers of ten separate.

| Useful number | Value |
|---|---|
| Atom spacing in a solid | 0.2 to 0.3 nm |
| Air density, sound speed | 1.2 kg/m³, 340 m/s |
| Sunlight above the atmosphere | 1361 W/m² |
| Human power, resting and working hard | 100 W, 400 W |
| Seconds in a year | $3.15\times10^7$ |
| $k_BT$ at room temperature | 1/40 eV |
| Earth's radius, mass | 6370 km, $6.0\times10^{24}$ kg |

:::ex How fast does a water drop wobble?
A floating drop of radius $R$ is held together by surface tension $\gamma$. Its period can depend on $\rho$, $R$ and $\gamma$. Try $T=\rho^aR^b\gamma^c$:

mass: $a+c=0$; length: $-3a+b=0$; time: $-2c=1$.

So $c=-\tfrac12$, $a=\tfrac12$, $b=\tfrac32$ and $T\sim\sqrt{\dfrac{\rho R^3}\gamma}$. For a 1 mm drop that's about 4 ms. The exact result only adds a factor of about 2.
:::

:::trap
Small-angle and first-order approximations save time, but check the size. $\sin\theta\approx\theta$ is within 1% up to about 14°.
:::

### Also worth knowing

- **Height of the noon Sun** above the horizon: $90^\circ-\text{latitude}$ at the equinoxes, and $23.4^\circ$ more or less at the summer and winter solstices. Power on flat ground goes as the **sine** of that height.
- **Density from a crystal:** $\rho=\dfrac{(\text{atoms per cell})\,M}{N_A\,a^3}$. Count a corner atom as 1/8, an edge atom as 1/4 and a face atom as 1/2.
- **Scaling laws combine.** If a star's power goes as $M^{3.5}$ and its fuel as $M$, its lifetime goes as $M^{-2.5}$.
- Filling a balloon at a constant rate, $R^3\propto t$, so the radius grows quickly at first and then slowly.

?mc d2 B
Short ripples on deep water are controlled by surface tension $\gamma$ (N/m), density $\rho$ and wavelength $\lambda$. Which expression could be their speed?
a) $\sqrt{\gamma\lambda/\rho}$
b) $\sqrt{2\pi\gamma/\rho\lambda}$
c) $\gamma/\rho\lambda$
d) $\sqrt{\rho\lambda/\gamma}$
sol:
$[\gamma/\rho\lambda]=\dfrac{\text{kg/s}^2}{(\text{kg/m}^3)\text{m}}=\text{m}^2/\text{s}^2$. Its square root is a speed. Units can't tell you the $2\pi$, but they rule out the other three.
?end

?mc d1 C
An animal is scaled up to twice its size in every direction, with the same materials. The stress in its leg bones becomes
a) the same
b) $\sqrt2$ times as large
c) twice as large
d) four times as large
sol:
Weight grows by 8 and bone area by 4.
?end

?mc d1 A
A solid cube is cut into 27 equal smaller cubes. The total surface area becomes
a) 3 times as large
b) 9 times as large
c) 27 times as large
d) the same
sol:
Each small cube has $\tfrac19$ of the original area, and there are 27: $27/9=3$.
check: 27/9 ~ 3
?end

?mc d1 D
About how many times does a human heart beat in a lifetime?
a) $3\times10^6$
b) $3\times10^7$
c) $3\times10^8$
d) $3\times10^9$
sol:
About 1.2 beats per second for 80 years of $3\times10^7$ s: $1.2(2.5\times10^9)=3\times10^9$.
check: 1.2*80*3.15e7/1e9 ~ 3.02
?end

?mc d2 C
Block $m$ on a frictionless movable wedge of mass $M$ slides down and leaves with speed $v$. Without solving, which formula could be right?
a) $v=\sqrt{2gh\,\dfrac mM}$
b) $v=\sqrt{2gh\,\dfrac{M+m}M}$
c) $v=\sqrt{2gh\,\dfrac M{M+m}}$
d) $v=\sqrt{2gh\,\dfrac m{M+m}}$
sol:
For a very heavy wedge, $v\to\sqrt{2gh}$, which leaves (b) and (c). The wedge takes some of the energy, so $v$ must be **less** than $\sqrt{2gh}$. Only (c) works.
?end

?fr d2
The radius of the fireball from a large explosion can depend only on the energy $E$, the time $t$ and the density of the air $\rho$. Find the formula by units. A photo shows $R=140$ m at $t=25$ ms. Estimate the energy in kilotons of TNT (1 kt = 4.2 × 10¹² J).
ans: R ~ (Et²/ρ)^(1/5); about 25 kt
hint: Try $R=E^at^b\rho^c$. Mass has to cancel.
sol:
$[E/\rho]=\text{m}^5/\text{s}^2$, so $R\sim\left(\dfrac{Et^2}\rho\right)^{1/5}$ and

$$E\sim\frac{\rho R^5}{t^2}=\frac{1.2(140)^5}{(0.025)^2}=1.0\times10^{14}\text{ J}\approx25\text{ kt}$$

G. I. Taylor did this for the first nuclear test from published photographs, while the yield was still secret.
check: 1.2*140**5/0.025**2/4.2e12 ~ 24.6
?end

?fr d1
How long can a uniform steel cable hang straight down before it breaks under its own weight? Use a strength of $1.0\times10^9$ Pa and density 7850 kg/m³. Does a thicker cable help?
ans: 13 km; no
hint: The top of the cable supports all the rest.
sol:
Stress at the top is $\dfrac{\rho ALg}{A}=\rho gL$. So $L=\dfrac{10^9}{7850(9.81)}=1.3\times10^4$ m. The area cancels, so thickness doesn't help, but **tapering** does. This is the first obstacle for a space elevator.
check: 1e9/(7850*9.81)/1e3 ~ 13.0
?end

?fr d2
A country uses 600 TWh of electricity a year. Averaged over day, night and weather, sunlight delivers 150 W/m². With panels that are 20% efficient, what area would supply all of it?
ans: about 2300 km², a square 48 km on a side
hint: Convert TWh per year into an average power first.
sol:
$\dfrac{6.0\times10^{14}\text{ Wh}}{8766\text{ h}}=6.8\times10^{10}$ W. Each square metre gives $0.20(150)=30$ W, so the area is $2.3\times10^9$ m².
check: 600e12/8766/30/1e6 ~ 2282
?end

?mc d2 B
At latitude 50° N, the height of the noon Sun above the horizon on the winter solstice is about
a) 7°
b) 17°
c) 40°
d) 63°
sol:
$90-50-23.4=16.6^\circ$. Flat ground gets only $\sin16.6^\circ=29\%$ of full sunlight.
check: 90-50-23.4 ~ 16.6
?end

?mc d2 D
A star's power output grows as $M^{3.5}$ and its fuel as $M$. A star four times as massive as the Sun lives
a) 4 times as long
b) 1/4 as long
c) 1/8 as long
d) 1/32 as long
sol:
Lifetime $\propto M/M^{3.5}=M^{-2.5}$, and $4^{-2.5}=1/32$.
check: 4**2.5 ~ 32
?end

=== s2
title: Graphs, data and uncertainty
goal: Turn a table or graph into a straight line, read constants from it, and say how sure you are.
read: 10
---
The cover page of recent papers warns that long problems may need graphing or measuring from a graph. Those are the most dependable marks on the paper if you've practised.

### Make it a straight line

Rearrange the formula so that one combination of variables is linear in another. The slope and the intercept then have physical meaning.

| Relation | Plot | Slope | Intercept |
|---|---|---|---|
| $T=2\pi\sqrt{L/g}$ | $T^2$ against $L$ | $4\pi^2/g$ | 0 |
| $x=\tfrac12at^2$ | $x$ against $t^2$ | $a/2$ | 0 |
| $V=\mathcal E-Ir$ | $V$ against $I$ | $-r$ | $\mathcal E$ |
| $eV_s=hf-W$ | $V_s$ against $f$ | $h/e$ | $-W/e$ |
| $\tfrac1{d_o}+\tfrac1{d_i}=\tfrac1f$ | $1/d_i$ against $1/d_o$ | $-1$ | $1/f$ |
| $N=N_0e^{-\lambda t}$ | $\ln N$ against $t$ | $-\lambda$ | $\ln N_0$ |
| $y=kx^n$ | $\log y$ against $\log x$ | $n$ | $\log k$ |

### Drawing one that earns marks

1. Label both axes with the quantity **and** unit.
2. Choose scales that fill more than half of the page, in steps of 1, 2 or 5.
3. Plot small clear points. Draw one best line with as many points above as below. Don't force it through the origin.
4. Take the slope from two points **on the line**, far apart, not from data points. Show the triangle.
5. Give the slope a unit, then convert it to the constant you want.

### What areas mean

Area under $v$-$t$ is displacement, under $F$-$x$ is work, under $F$-$t$ is impulse, under $P$-$V$ is work by the gas, and under $I$-$t$ is charge.

### Uncertainty, fast version

- Adding or subtracting: add the **absolute** uncertainties.
- Multiplying or dividing: add the **percentage** uncertainties.
- Powers: multiply the percentage by the power.

This gives the worst case. Adding in quadrature gives the more likely spread. Either is fine if you say which one you used.

### Measuring from a photo

Find something of known size in the picture, set a scale, and measure with a ruler. State what you assumed. A reasonable estimate with stated assumptions gets the marks; refusing to estimate gets none.

:::ex Reading g from a strobe photo
A ball falls past a ruler, photographed every 0.050 s. Positions: 0, 3.6, 9.7, 18.2, 29.2 cm.

The gaps are 3.6, 6.1, 8.5 and 11.0 cm, and the gaps grow by 2.5, 2.4 and 2.5, averaging 2.47 cm. For constant acceleration that growth is $a(\Delta t)^2$, so

$$a=\frac{0.0247}{(0.050)^2}=9.9\text{ m/s}^2$$

You don't need to know when the ball was released.
:::

:::trap
A graph of $\ln N$ has no unit on its vertical axis, but its slope does: 1/time. Leaving it off loses an easy mark.
:::

### Also worth knowing

- **Wheels on video:** a wheel with $N$ identical spokes looks still if it turns a whole number of $1/N$ turns between frames. Slightly less than that and it seems to turn backward.
- **Speed from a video** is (distance on the scale) × (frames per second) ÷ (number of frames).
- The area under part of a spectrum is the power in that range of wavelengths. A lamp's efficiency is the visible area over the total.

?mc d1 B
On a graph of $\log y$ against $\log x$, the points lie on a straight line of slope 1.5. Then
a) $y\propto1.5x$
b) $y\propto x^{1.5}$
c) $y\propto1.5^x$
d) $y\propto\log x$
sol:
$\log y=1.5\log x+\text{const}$ means $y\propto x^{3/2}$. An exponential would give a straight line on a graph of $\log y$ against $x$. Orbital periods against radius look like this.
?end

?mc d2 C
The density of a cylinder is found from its mass (±1%), radius (±2%) and height (±1%). The worst-case uncertainty in the density is
a) 2%
b) 4%
c) 6%
d) 8%
sol:
$\rho=m/\pi r^2h$: $1+2(2)+1=6\%$. The radius matters most, so measure it most carefully.
check: 1+4+1 ~ 6
?end

?mc d2 A
A plot of $\ln N$ against time is a straight line falling by 0.050 per minute. The half-life is about
a) 14 min
b) 20 min
c) 10 min
d) 35 min
sol:
$\lambda=0.050$ /min and $T=\ln2/\lambda=13.9$ min.
check: log(2)/0.05 ~ 13.9
?end

?mc d1 D
A battery's terminal voltage is plotted against current. The line starts at 9.0 V and falls to 7.5 V at 3.0 A. The internal resistance is
a) 3.0 Ω
b) 2.5 Ω
c) 1.5 Ω
d) 0.50 Ω
sol:
$r=-\text{slope}=1.5/3.0=0.50$ Ω.
check: 1.5/3 ~ 0.5
?end

?fr d2
A capacitor discharges through a 100 kΩ resistor. Its voltage at 0, 10, 20, 30 and 40 s is 9.00, 6.03, 4.04, 2.71 and 1.82 V. Show that the decay is exponential and find the capacitance.
ans: 250 µF
hint: Take ln V, or check that equal times give equal ratios.
sol:
The ratios are 0.670, 0.670, 0.671 and 0.672, all equal, so it's exponential. $\ln V$ runs 2.197, 1.797, 1.396, 0.997, 0.599, with slope $-0.0400$ /s.

$\tau=25.0$ s and $C=\tau/R=250$ µF.
check: 40/log(9/1.82)/1e5*1e6 ~ 250
?end

?fr d2
Stopping voltages for a metal: 0.40 V at $5.5\times10^{14}$ Hz, 1.02 V at $7.0\times10^{14}$ Hz and 1.65 V at $8.5\times10^{14}$ Hz. Find Planck's constant and the work function.
ans: 6.7 × 10⁻³⁴ J·s; 1.9 eV
hint: $V_s=\dfrac hef-\dfrac We$.
sol:
Slope: $\dfrac{1.65-0.40}{3.0\times10^{14}}=4.17\times10^{-15}$ V·s, so $h=1.6\times10^{-19}(4.17\times10^{-15})=6.7\times10^{-34}$ J·s.

$W/e=4.17\times10^{-15}(5.5\times10^{14})-0.40=1.9$ V, so $W=1.9$ eV.
check: 1.25/3e14*1.6e-19*1e34 ~ 6.67
check: 1.25/3e14*5.5e14-0.4 ~ 1.89
?end

?mc d2 A
A wheel with 8 identical spokes is filmed at 24 frames per second and looks still. The slowest speed at which it could be turning is
a) 3 turns per second
b) 8 turns per second
c) 24 turns per second
d) 192 turns per second
sol:
It looks the same after 1/8 of a turn. One eighth per frame is $24/8=3$ turns per second.
check: 24/8 ~ 3
?end

=== s3
title: Long answers and exam strategy
goal: Collect every mark you can earn in three hours.
read: 10
---
### How the paper is scored

- **Section A:** 25 multiple choice, worth 40%.
- **Section B:** 3 long problems out of 20 each, worth 60% together.
- Your Section A score also decides whether Section B gets marked nationally.
- Wrong answers cost nothing, so **never leave a blank**.

One multiple-choice question is worth 1.6% of the total. One long problem is worth 20%.

### A time plan

| Minutes | What |
|---|---|
| 0 to 5 | Read all three long problems. Let them sit in the back of your mind. |
| 5 to 70 | Section A in two passes |
| 70 to 170 | Section B, about 33 minutes each, best one first |
| 170 to 180 | Blanks, units, signs, names on every sheet |

**First pass of Section A:** answer what you can in under 2 minutes each. Circle the rest. **Second pass:** units, limits, elimination, then guess.

Leave a long problem when you've gone 8 minutes without writing anything new. The first half of every problem is worth more per minute than the second half.

### How to write a long answer

1. **Diagram** with labelled variables. Draw it even when the problem gives one.
2. **Say the principle** in words: "Angular momentum about the hinge is conserved during the collision."
3. **Equations in symbols** before any numbers.
4. **Solve in symbols**, then substitute once.
5. **Number, unit, and 2 or 3 significant figures**, in a box.
6. **One check**: a limit, a unit or a rough size.

If you can't finish part (a), write "Let the answer to (a) be $v_0$" and carry on. Later parts are marked on method.

For estimates, list your assumptions with numbers: "ball radius about 3 cm". Markers look for those.

### An answer that gets full marks

:::ex What it looks like on paper
**Problem.** A 2.0 kg block slides from rest down a 1.5 m, 30° ramp with $\mu_k=0.20$ and then compresses a spring with $k=500$ N/m on a level, frictionless floor. Find the greatest compression.

**Answer.** *Work-energy from the top of the ramp to greatest compression, where the block is at rest. Friction acts only on the ramp.*

$$mgd\sin\theta-\mu mg\cos\theta\,d=\tfrac12kx^2$$

$$x=\sqrt{\frac{2mgd(\sin\theta-\mu\cos\theta)}k}$$

$$x=\sqrt{\frac{2(2.0)(9.81)(1.5)(0.500-0.173)}{500}}=0.196\text{ m}\approx\boxed{0.20\text{ m}}$$

*Check: as $\mu\to\tan\theta$ the block never gains speed and $x\to0$. ✓*

That took eight lines. A marker can give credit at each one even if the number is wrong.
:::

### The day before and the day itself

- Stop new problems the day before. Read your mistake list and the formula page once.
- Bring two pens, pencils, a ruler, a protractor, and a **non-programmable** calculator with fresh batteries. Programmable calculators aren't allowed.
- Eat first. It's three hours.
- The paper gives a data sheet with constants. Look at it before you start, so you know what's there.

:::trap
Don't spend 15 minutes on one multiple-choice question. At 1.6% each, it's the worst trade on the paper.
:::

?fr d2
You have 12 minutes left. One long problem has part (a) done (6 of 20 marks) and you can see how to start part (b), worth 8. Four multiple-choice questions are blank. What order do you work in?
ans: Guess the four blanks now (30 seconds), then write part (b), then return to the blanks if time is left
hint: Compare marks per minute, and remember that blanks are guaranteed zeros.
sol:
Filling in four guesses takes seconds and is worth about $4(1.6)/5\approx1.3\%$ on average. Part (b) is worth up to 8% for 10 minutes. Working four hard multiple-choice questions properly would give at most 6.4% and probably wouldn't fit in the time. Guess first, so the blanks are covered whatever happens.
check: 4*1.6/5 ~ 1.28
?end
