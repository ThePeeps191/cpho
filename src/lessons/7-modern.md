=== q1
title: Special relativity
goal: Solve time dilation, length contraction, simultaneity and relativistic energy questions with a handful of formulas.
read: 14
---
Relativity turns up on almost every paper, usually as one question, and it isn't in Physics 20 or 30. The whole toolkit fits on one page.

### The toolkit

$$\gamma=\frac1{\sqrt{1-v^2/c^2}}$$

| Effect | Formula | Careful about |
|---|---|---|
| Time dilation | $\Delta t=\gamma\,\Delta t_0$ | $\Delta t_0$ is measured by the clock present at **both** events |
| Length contraction | $L=L_0/\gamma$ | Only along the motion |
| Adding velocities | $u=\dfrac{u'+v}{1+u'v/c^2}$ | Never gives more than $c$ |
| Simultaneity | $\Delta t'=\gamma\left(\Delta t-\dfrac{v\Delta x}{c^2}\right)$ | Depends on separation **along** the motion |

Values worth knowing: $v=0.6c\to\gamma=1.25$, $v=0.8c\to\gamma=\tfrac53$, $v=0.866c\to\gamma=2$, $v=0.995c\to\gamma\approx10$.

For $\gamma\gg1$, $1-\dfrac vc\approx\dfrac1{2\gamma^2}$.

### Simultaneity

If two clocks a distance $L_0$ apart are synchronised in their own frame and that frame moves past you at $v$, you see the **rear** clock ahead by $\dfrac{vL_0}{c^2}$. Clocks placed at right angles to the motion agree for everyone.

### The interval

All observers agree on

$$s^2=(c\Delta t)^2-\Delta x^2$$

If $s^2>0$, there is a frame where the two events happen at the same **place**, separated by time $s/c$, and their order is fixed. If $s^2<0$, there is a frame where they happen at the same **time**, and neither can cause the other.

### Energy and momentum

$$E=\gamma mc^2,\quad p=\gamma mv,\quad E^2=(pc)^2+(mc^2)^2,\quad K=(\gamma-1)mc^2,\quad\frac vc=\frac{pc}E$$

For particles with no mass, $E=pc$. Work in MeV and the numbers stay small: an electron's $mc^2$ is 0.511 MeV and a proton's is 938 MeV.

### Collisions and decays

Total energy and total momentum are conserved, but the total of the masses is **not**. The quantity $E_{\text{tot}}^2-(p_{\text{tot}}c)^2$ is the same before and after, and the same in every frame. For a threshold question, evaluate it before in the lab frame, and after in the frame where the products are at rest together.

:::ex Muons from the sky
Muons are made about 10 km up and live 2.2 µs on average. At $0.995c$ they'd travel only 660 m in that time, yet many reach the ground.

**Our view:** their clocks run slow by $\gamma=10$, so they live about 22 µs and can cover 6.6 km on average.

**The muon's view:** it lives 2.2 µs, but the atmosphere is contracted to 1.0 km.

Both descriptions give the same number of survivors. Checking that two frames agree is a good way to catch mistakes.
:::

:::trap
Use the formula with the right "proper" quantity. Proper time belongs to the frame where the events are at the same place. Proper length belongs to the frame where the object is at rest. They're usually different frames.
:::

?mc d1 B
A ship travels to a star 8.0 light-years away at $0.80c$. The trip takes, according to the crew,
a) 10 years
b) 6.0 years
c) 8.0 years
d) 4.8 years
sol:
From Earth it takes $8.0/0.80=10$ years. The crew's clock is at both events, so it reads $10/\gamma=10(0.60)=6.0$ years. The crew sees the distance as 4.8 light-years, which takes $4.8/0.80=6.0$ years.
check: 10*0.6 ~ 6
?end

?mc d1 A
Two ships approach each other, each moving at $0.50c$ relative to Earth. One crew measures the other ship's speed as
a) $0.80c$
b) $1.00c$
c) $0.87c$
d) $0.75c$
sol:
$\dfrac{0.50+0.50}{1+0.25}=0.80$.
check: 1/1.25 ~ 0.8
?end

?mc d2 D
An electron's kinetic energy equals its rest energy. Its speed is
a) $0.50c$
b) $0.71c$
c) $c$
d) $0.87c$
sol:
$\gamma-1=1$, so $\gamma=2$ and $v=c\sqrt{1-\tfrac14}=0.87c$.
check: sqrt(3/4) ~ 0.866
?end

?mc d2 C
In one frame two events are 4.0 light-years apart and 5.0 years apart in time. In the frame where they happen at the same place, the time between them is
a) 1.0 year
b) 5.0 years
c) 3.0 years
d) There is no such frame.
sol:
$s^2=5.0^2-4.0^2=9.0$, which is positive, so the frame exists and the time is 3.0 years. It moves at $0.80c$.
check: sqrt(25-16) ~ 3
?end

?mc d2 B
A long train moves past a platform. Two lightning bolts strike its ends at the same time according to a person on the platform. According to a passenger on the train,
a) they also strike at the same time
b) the bolt at the front strikes first
c) the bolt at the rear strikes first
d) the order depends on the passenger's seat
sol:
The passenger moves toward the light from the front and meets it first. The passenger is midway between the strikes in the train's frame and the light speed is the same from both, so the front strike must have happened earlier. Using the formula with $\Delta t=0$: $\Delta t'=-\gamma v\Delta x/c^2$, so the event farther forward is earlier. The seat affects when the light arrives, but not the corrected times.
?end

?fr d2
Muons are created 10 km above the ground moving at $0.995c$. Their average life is 2.20 µs, and the fraction surviving after time $t$ on their own clock is $e^{-t/\tau}$. What fraction reaches the ground? What would it be without relativity?
ans: 22%, against 2.4 × 10⁻⁷
hint: How much time passes on the muon's own clock during the trip?
sol:
$\gamma=\dfrac1{\sqrt{1-0.995^2}}=10.0$. The trip takes $\dfrac{10^4}{0.995c}=33.5$ µs for us and 3.35 µs on the muon's clock.

Survivors: $e^{-3.35/2.20}=0.22$. Without relativity: $e^{-33.5/2.20}=2.4\times10^{-7}$. The detection of plenty of muons at ground level is a direct test of time dilation.
check: exp(-1e4/(0.995*3e8)*sqrt(1-0.995**2)/2.2e-6) ~ 0.2188
check: exp(-1e4/(0.995*3e8)/2.2e-6)*1e7 ~ 2.42 tol 0.05
?end

?fr d2
A particle at rest breaks into two identical pieces, each of mass $m$, that fly apart at $0.60c$. Find the original particle's mass in terms of $m$.
ans: 2.5 m
hint: Conserve total energy, including rest energy.
sol:
$Mc^2=2\gamma mc^2$ with $\gamma=1.25$, so $M=2.5m$. The extra $0.5m$ has become kinetic energy. Run the film backwards and a sticking collision makes a heavier particle.
check: 2/sqrt(1-0.36) ~ 2.5
?end

?fr d3
A proton beam hits protons at rest. Find the smallest beam kinetic energy that can make an extra proton-antiproton pair, $p+p\to p+p+p+\bar p$. Use $m_pc^2=938$ MeV.
ans: 6 mc² = 5.6 GeV
hint: At threshold all four products move together. Compare $E_{tot}^2-(p_{tot}c)^2$ before and after.
sol:
Let $\mu=m_pc^2$ and the beam's total energy be $E$.

Before: $(E+\mu)^2-(pc)^2=E^2+2E\mu+\mu^2-(E^2-\mu^2)=2E\mu+2\mu^2$.

After, in the frame where the four are at rest: $(4\mu)^2$.

So $2E\mu+2\mu^2=16\mu^2$, $E=7\mu$, and $K=6\mu=5.6$ GeV. Only $2\mu$ goes into new mass. The rest is kinetic energy that momentum conservation forces the products to keep, which is why modern colliders fire two beams at each other.
check: 6*0.938 ~ 5.63
?end

?mc d1 A
In the lab, a beam of unstable particles lives twice as long on average as the same particles at rest. Their speed is about
a) $0.87c$
b) $0.50c$
c) $0.71c$
d) $0.97c$
sol:
$\gamma=2$, so $v=c\sqrt{1-\tfrac14}=0.87c$.
check: sqrt(0.75) ~ 0.866
?end

=== q2
title: Photons, atoms and nuclei
goal: Count photons, balance energies in eV, and use decay and scattering formulas without hesitation.
read: 14
---
This is the atomic and nuclear end of Physics 30, plus radiation pressure, LEDs and relativistic pieces that school usually skips. It's about 5% of the multiple choice and it's quick to learn.

### Work in eV and nm

$$E_{\text{photon}}=hf=\frac{hc}\lambda=\frac{1240\text{ eV·nm}}\lambda$$

Memorise 1240. Visible light, 400 to 700 nm, is 3.1 to 1.8 eV.

A light source of power $P$ emits $\dfrac P{hc/\lambda}$ photons per second. Brighter means **more** photons, not more energetic ones.

### Photoelectric effect

$K_{\max}=hf-W$. Below the threshold frequency nothing comes out, however bright the light. Above it, more intensity gives more electrons with the same maximum energy.

An **LED** is the reverse process: each electron gives its energy to one photon, so the turn-on voltage is close to the photon energy in eV. Red needs about 1.9 V and blue about 2.7 V.

### Momentum of light

$p=E/c=h/\lambda$. Light of intensity $I$ pushes with pressure $I/c$ when absorbed and $2I/c$ when reflected straight back.

For a sphere that absorbs light, use its cross-section $\pi r^2$.

### Compton scattering

A photon bounces off an electron at rest and comes away with a longer wavelength:

$$\lambda'-\lambda=\frac h{m_ec}(1-\cos\theta),\qquad\frac h{m_ec}=0.00243\text{ nm}$$

To derive it, write momentum conservation as $\vec p_e=\vec p-\vec p\,'$, square it, use $E_e^2=(p_ec)^2+(m_ec^2)^2$, and eliminate the electron.

!fig compton | Compton scattering. Square the momentum equation to remove the electron's angle.

### Matter waves

$\lambda=h/p$. For a slow particle $p=\sqrt{2mK}$. For an electron accelerated through $V$ volts, $\lambda\approx\dfrac{1.23\text{ nm}}{\sqrt V}$. Faster means shorter.

### Hydrogen

$E_n=-\dfrac{13.6\text{ eV}}{n^2}$. A photon carries the difference between two levels. The smaller the gap, the longer the wavelength. From level $n$ there are $\dfrac{n(n-1)}2$ possible lines.

### Nuclei

$N=N_0\,2^{-t/T}=N_0e^{-\lambda t}$ with $\lambda=\dfrac{\ln2}T$, and activity $=\lambda N$. Reactions release $\Delta m\,c^2$, with 1 u = 931.5 MeV. Alpha particles are stopped by paper, beta by aluminium, and gamma needs lead. Alpha and beta bend opposite ways in a magnetic field, and gamma doesn't bend.

Counting $N$ events has a random uncertainty of about $\sqrt N$. A detector that's dead for time $\tau$ after each count misses some, and the true rate is $\dfrac m{1-m\tau}$ for a measured rate $m$.

:::ex A solar sail that beats gravity
A perfectly reflecting sail faces the Sun. The light pushes with $\dfrac{2I}c$ per area and gravity pulls with $\sigma g_\odot$ per area, where $\sigma$ is the mass per area. At the Earth's distance $I=1361$ W/m² and $g_\odot=5.9\times10^{-3}$ m/s², so they balance at

$$\sigma=\frac{2I}{cg_\odot}=1.5\text{ g/m}^2$$

Both $I$ and $g_\odot$ fall as $1/r^2$, so a sail that balances here balances **everywhere**.
:::

:::trap
Use $p=\sqrt{2mK}$ only while $K\ll mc^2$. For electrons that fails above roughly 50 keV, and for photons it never works.
:::

### Also worth knowing

- An LED gives out at most one photon per electron, so at most $I/e$ photons per second.

?mc d1 B
Light above the threshold frequency shines on a metal. The intensity is doubled at the same frequency. The emitted electrons
a) have twice the maximum energy, in the same number
b) are twice as many, with the same maximum energy
c) are twice as many, with twice the maximum energy
d) are unchanged
sol:
Twice the photons, each with the same energy, one electron per photon.
?end

?mc d1 C
A blue LED emits at 470 nm. The smallest voltage at which it lights is about
a) 1.2 V
b) 1.9 V
c) 2.6 V
d) 4.7 V
sol:
$1240/470=2.64$ eV per photon, supplied by one electron crossing 2.64 V.
check: 1240/470 ~ 2.64
?end

?mc d2 A
Electrons are accelerated from rest through 100 V. Their wavelength is about
a) 0.12 nm
b) 1.2 nm
c) 12 nm
d) 0.012 nm
sol:
$1.23/\sqrt{100}=0.12$ nm, about the size of an atom. That's why electrons diffract from crystals.
check: 6.63e-34/sqrt(2*9.11e-31*1.6e-19*100)*1e9 ~ 0.1228
?end

?mc d2 D
Hydrogen atoms are all excited to $n=4$. How many different wavelengths can they emit, and which transition gives the longest one?
a) 3, from 4 to 1
b) 3, from 4 to 3
c) 6, from 2 to 1
d) 6, from 4 to 3
sol:
$\tfrac{4\cdot3}2=6$ lines. The smallest energy gap, $4\to3$, gives the longest wavelength.
?end

?mc d1 C
A sample's activity falls to one eighth in 30 days. Its half-life is
a) 3.75 days
b) 7.5 days
c) 10 days
d) 15 days
sol:
One eighth is three half-lives.
check: 30/3 ~ 10
?end

?fr d1
A 5.0 mW laser pointer emits at 650 nm. How many photons leave it each second, and what force does the beam exert on a black card?
ans: 1.6 × 10¹⁶ per second; 1.7 × 10⁻¹¹ N
hint: Absorbed light delivers momentum E/c.
sol:
Photon energy: $1240/650=1.91$ eV $=3.05\times10^{-19}$ J, so $\dfrac{5.0\times10^{-3}}{3.05\times10^{-19}}=1.6\times10^{16}$ per second.

$F=P/c=1.7\times10^{-11}$ N.
check: 5e-3/(1240/650*1.6e-19)/1e16 ~ 1.64
check: 5e-3/3e8*1e11 ~ 1.67
?end

?fr d2
An X-ray photon of wavelength 0.0100 nm scatters at 90° from an electron at rest. Find the scattered wavelength and the electron's kinetic energy.
ans: 0.0124 nm; 24 keV
hint: The electron gets whatever energy the photon loses.
sol:
$\lambda'=0.0100+0.00243=0.0124$ nm.

$K=1240\left(\dfrac1{0.0100}-\dfrac1{0.01243}\right)=124.0-99.8=24$ keV. Visible light shifts by the same 0.00243 nm, but that's less than one part in $10^5$ of its wavelength, so nobody notices.
check: 1240*(1/0.01-1/0.01243)/1e3 ~ 24.2
?end

?fr d2
Living wood gives 15.3 carbon-14 decays per minute per gram of carbon. An old beam gives 5.1. The half-life is 5730 years. How old is the beam? If you count decays from 1.0 g for one hour, roughly what percentage uncertainty does the randomness of counting give?
ans: about 9100 years; about 6%
hint: Use log base 2. For counting, N events have uncertainty √N.
sol:
$t=5730\log_2\dfrac{15.3}{5.1}=5730(1.585)=9080$ years.

In an hour you expect $5.1(60)=306$ counts, with uncertainty $\sqrt{306}=17.5$, or 5.7%. Counting four times longer halves that.
check: 5730*log(3)/log(2) ~ 9082
check: 100/sqrt(306) ~ 5.72
?end

?mc d1 C
An LED carries 20 mA. The greatest number of photons it could emit each second is about
a) $2\times10^{16}$
b) $3\times10^{15}$
c) $1\times10^{17}$
d) $6\times10^{18}$
sol:
At most one per electron: $\dfrac{0.020}{1.6\times10^{-19}}=1.25\times10^{17}$.
check: 0.02/1.6e-19/1e17 ~ 1.25
?end

