=== e1
title: Electric fields, potential and conductors
goal: Use symmetry, Gauss's law and energy instead of adding vectors by hand.
read: 14
---
Coulomb's law and field arrows are Physics 30. CAP adds three tools: Gauss's law, conductors, and energy for several charges.

### Superposition with symmetry

Before adding anything, look for a symmetric arrangement with zero field at the point of interest. If one charge is **missing** from it, the field equals that of the opposite charge placed in the gap. The "missing piece" trick replaces five vectors with one.

### Gauss's law

The total flux out of a closed surface depends only on the charge inside:

$$\oint\vec E\cdot d\vec A=\frac{Q_{\text{in}}}{\varepsilon_0}$$

With enough symmetry it gives the field immediately:

| Charge | Field |
|---|---|
| Outside any spherically symmetric charge | $kQ/r^2$ |
| Inside a hollow shell | 0 |
| Inside a uniformly charged ball | $kQr/R^3$ |
| Long line, charge per length $\lambda$ | $\lambda/2\pi\varepsilon_0r$ |
| Large sheet, charge per area $\sigma$ | $\sigma/2\varepsilon_0$ |
| Just outside a conductor | $\sigma/\varepsilon_0$ |

Flux also works without symmetry: a charge at the centre of a cube sends exactly $\tfrac16$ of its flux through each face.

### Potential and energy

Potential is a scalar, so just add numbers: $V=\sum kq_i/r_i$. The field points from high to low potential, and $E=-dV/dx$ is the slope of the $V$ graph.

The energy of a group of charges is the sum over **pairs**: $U=\sum kq_iq_j/r_{ij}$. When charges are released, total energy and momentum are conserved. If two bodies are both free to move, they are closest when their velocities are **equal**, not when they stop.

### Conductors at rest

1. The field inside is zero, and the whole conductor is at one potential.
2. All excess charge sits on the surface, and the field leaves at right angles.
3. Charge crowds onto sharp parts. For two connected spheres, $Q\propto R$, so $\sigma\propto1/R$.
4. A neutral conductor near a charge is always **attracted**. The near side gets the opposite charge.

### Image charges

A charge $q$ at distance $d$ from a large grounded plate feels the same force as if the plate were replaced by $-q$ at its mirror position: $F=\dfrac{kq^2}{4d^2}$, toward the plate.

!fig image | The grounded plate acts like an opposite charge at the mirror position.

:::ex Two overlapping balls of charge
A ball of uniform charge density $+\rho$ overlaps a ball of $-\rho$, with their centres separated by $\vec s$. In the overlap the fields are $\dfrac{\rho}{3\varepsilon_0}\vec r_1$ and $-\dfrac{\rho}{3\varepsilon_0}\vec r_2$. Their sum is

$$\vec E=\frac{\rho}{3\varepsilon_0}(\vec r_1-\vec r_2)=\text{constant}$$

The field is **uniform** throughout the overlap. Shrinking $\vec s$ turns this into a model of a polarised sphere, which is how you find the charge induced on a metal ball in a uniform field.
:::

:::trap
Zero field doesn't mean zero potential, and zero potential doesn't mean zero field. Midway between two equal positive charges $E=0$ but $V\neq0$. Midway between $+q$ and $-q$, $V=0$ but $E\neq0$.
:::

### Also worth knowing

- **Identical spheres that touch** share the total charge equally. Add the charges with their signs, then halve.
- **A charge anywhere inside a neutral hollow metal sphere** makes the same field outside as if it sat at the centre. The outside can't tell where it is.
- In a material that fills all the space, forces between charges drop by the factor $\kappa$. A slab that fills only part of the gap doesn't simply screen: its near face gets opposite charge, so add the forces from the induced charges.

?mc d2 C
Twelve equal positive charges $q$ sit at the hour marks of a clock face of radius $r$. The charge at 3 o'clock is removed. The field at the centre is
a) zero
b) $11kq/r^2$, toward 9 o'clock
c) $kq/r^2$, toward 3 o'clock
d) $kq/r^2$, toward 9 o'clock
sol:
All twelve give zero. Removing one is the same as adding $-q$ at 3 o'clock, whose field at the centre points toward it. In other words, the charge at 9 o'clock is no longer balanced and pushes toward 3.
?end

?mc d2 B
Two metal spheres of radii $R$ and $3R$, far apart, are joined by a long thin wire and share a total charge $Q$. Which statement is correct?
a) Each has $Q/2$.
b) The larger has $3Q/4$, but the field at the smaller one's surface is stronger.
c) The larger has $3Q/4$ and the stronger surface field.
d) The larger has $9Q/10$.
sol:
Equal potentials need $Q_1/R=Q_2/3R$, so the charges are $Q/4$ and $3Q/4$. The surface field is $V/R$, three times stronger at the small sphere.
?end

?mc d3 D
A point charge $q$ is placed at a **corner** of a cube. The total flux through the cube's six faces is
a) $q/\varepsilon_0$
b) $q/2\varepsilon_0$
c) $q/6\varepsilon_0$
d) $q/8\varepsilon_0$
sol:
Eight such cubes surround the corner completely, so each gets one eighth. Within this cube, the three faces touching the charge have zero flux, and each of the other three gets $q/24\varepsilon_0$.
?end

?mc d1 A
A point is moved from distance $r$ to distance $2r$ from a very long charged wire. The electric field there becomes
a) half as strong
b) a quarter as strong
c) the same
d) $1/\sqrt2$ as strong
sol:
A line's field falls as $1/r$. The flux spreads over a cylinder, whose area grows in proportion to $r$.
?end

?mc d2 A
A positively charged rod is brought near a neutral metal ball on an insulating stand, without touching it. The ball is
a) attracted
b) repelled
c) unaffected, since it's neutral
d) attracted or repelled depending on its size
sol:
Negative charge gathers on the near side and positive on the far side. The near charges feel the stronger force, so the net force is attractive.
?end

?fr d2
Two protons far apart are fired straight at each other, each at $1.0\times10^5$ m/s. How close do they get?
ans: 1.4 × 10⁻¹¹ m
hint: By symmetry both stop at the same moment.
sol:
$2\cdot\tfrac12mv^2=\dfrac{ke^2}{d}$, so $d=\dfrac{ke^2}{mv^2}=\dfrac{8.99\times10^9(1.6\times10^{-19})^2}{1.67\times10^{-27}(10^{10})}=1.4\times10^{-11}$ m.

If one proton had started at rest, both would be moving at $v/2$ at closest approach and only half the initial kinetic energy would be available.
check: 8.99e9*1.6e-19**2/(1.67e-27*1e10) ~ 1.38e-11
?end

?fr d2
Three beads, each with charge 2.0 µC and mass 10 g, are held at the corners of an equilateral triangle of side 30 cm and released together. Find their final speed.
ans: 4.9 m/s
hint: There are three pairs. By symmetry all three beads share the energy equally.
sol:
$U=3\dfrac{kq^2}{a}=3\cdot\dfrac{8.99\times10^9(4.0\times10^{-12})}{0.30}=0.360$ J.

$3\cdot\tfrac12mv^2=0.360$ J, so $v=\sqrt{\dfrac{2(0.360)}{3(0.010)}}=4.9$ m/s.
check: sqrt(2*3*8.99e9*4e-12/0.3/(3*0.01)) ~ 4.90
?end

?fr d3
A 5.0 nC point charge is 3.0 cm from a large grounded metal plate. Find the force on the charge and the electric field at the point of the plate closest to it.
ans: 6.2 × 10⁻⁵ N toward the plate; 1.0 × 10⁵ V/m
hint: Put an image charge −q 3.0 cm behind the plate. At the plate, both charges contribute to the field.
sol:
The separation is $2d=6.0$ cm: $F=\dfrac{kq^2}{4d^2}=6.2\times10^{-5}$ N.

At the plate, the fields of $+q$ and $-q$ point the same way and are equal: $E=\dfrac{2kq}{d^2}=1.0\times10^5$ V/m.
check: 8.99e9*25e-18/(4*9e-4) ~ 6.24e-5
check: 2*8.99e9*5e-9/9e-4 ~ 9.99e4
?end

?mc d2 C
Two identical small metal spheres carry +6 µC and −2 µC. They touch and are then returned to their original distance. The force between them is now
a) the same size, attractive
b) 1/3 as large, attractive
c) 1/3 as large, repulsive
d) 4/3 as large, repulsive
sol:
Each ends with $(6-2)/2=+2$ µC. The product goes from 12 to 4 and the sign changes.
check: 4/12 ~ 0.3333
?end

?mc d2 A
A point charge is held off-centre inside a neutral hollow metal sphere, without touching it. Outside the sphere, the electric field is
a) the same as for that charge at the sphere's centre
b) strongest on the side nearest the charge
c) zero
d) the same as if the sphere weren't there
sol:
Induced charge on the inner surface cancels the charge for everything in the metal. The equal charge left on the outer surface spreads evenly, since it feels nothing from inside.
?end

=== e2
title: Circuits
goal: Solve any resistor network by node voltages or symmetry, and reason about bulbs, diodes and drift speed.
read: 13
---
You have the basics from class. These are the methods that make contest networks short.

### Node voltages

This beats Kirchhoff's loops for almost everything. Set one node to 0 V, name the others, and for each unknown node write **current out = 0**:

$$\sum\frac{V_{\text{node}}-V_{\text{neighbour}}}{R}=0$$

One equation per unknown node, with no guessing of directions.

### Symmetry

- If two nodes must be at the **same potential** by symmetry, you can join them with a wire or cut any resistor between them.
- A balanced bridge ($R_1/R_2=R_3/R_4$) carries no current in the middle resistor.
- For an endless repeating network, adding one more section changes nothing. Set $R=$ (one section attached to $R$) and solve the quadratic.
- For an infinite grid, use superposition: push current in at one node and draw it out at another.

### Real batteries and power

A battery with internal resistance $r$ has terminal voltage $\mathcal E-Ir$. It delivers the most power to a load $R=r$, namely $\mathcal E^2/4r$, at 50% efficiency.

For a fixed **voltage**, $P=V^2/R$, so less resistance means more power. For a fixed **current**, $P=I^2R$, so it's the other way around. That settles every "which bulb is brighter" question: in series the higher resistance wins, in parallel the lower.

### Inside the wire

$R=\rho L/A$ and $I=nAqv_d$. The drift speed $v_d$ is tiny, well under 1 mm/s. The lamp lights at once because the **field** travels down the wire at close to light speed.

### Diodes and AC

An ideal diode is a wire when forward biased and a gap when reverse biased. Assume a state, solve, then check for consistency. An LED also needs a minimum forward voltage, roughly the photon energy in eV. For a sine wave, $V_{\text{rms}}=V_{\text{peak}}/\sqrt2$.

:::ex The corner-to-corner cube
Twelve resistors $R$ form the edges of a cube. Find the resistance between opposite corners.

Send in current $I$. At the first corner it splits into three equal parts by symmetry, then each splits in two, then they merge. The voltage along any path is $\tfrac I3R+\tfrac I6R+\tfrac I3R=\tfrac56IR$. So $R_{eq}=\tfrac56R$.
:::

:::ex An endless ladder
Each section has a series resistor $R$ and a shunt resistor $R$. Then

$$R_\infty=R+\frac{R\,R_\infty}{R+R_\infty}\ \Rightarrow\ R_\infty^2-RR_\infty-R^2=0\ \Rightarrow\ R_\infty=\frac{1+\sqrt5}2R$$

The golden ratio, about $1.618R$.
:::

:::trap
Adding a resistor in parallel always **lowers** the total resistance, however large that resistor is. Cutting any wire in a network can only raise it or leave it the same.
:::

### Also worth knowing

- A triangle of three equal resistors $R$ can be replaced by a star of three resistors $R/3$ joined at the centre. It rescues networks with no symmetry.
- Internal resistances of batteries in series always add, even if one battery is reversed. Only the emfs subtract.
- Free electrons per volume come from the density: $n=\rho N_A/M$ for one free electron per atom.

?mc d1 D
A wire is stretched uniformly to twice its length. Its resistance becomes
a) the same
b) $\sqrt2$ times as large
c) twice as large
d) four times as large
sol:
The volume is fixed, so doubling $L$ halves $A$, and $R=\rho L/A$ increases by 4.
?end

?mc d1 A
Two identical bulbs are connected to an ideal battery, first in parallel, then in series. Compared with the parallel case, each bulb in series uses
a) 1/4 of the power
b) 1/2 of the power
c) the same power
d) twice the power
sol:
Each gets half the voltage and $P\propto V^2$. This treats the resistance as constant. A real filament runs cooler in series and has less resistance, so it would use somewhat more than a quarter.
?end

?mc d2 C
Six equal resistors $R$ form the edges of a tetrahedron. The resistance between any two corners is
a) $R$
b) $2R/3$
c) $R/2$
d) $R/3$
sol:
The other two corners are at the same potential by symmetry, so the resistor joining them carries no current. What remains is $R$, $2R$ and $2R$ in parallel, which is $R/2$.
check: 1/(1+0.5+0.5) ~ 0.5
?end

?mc d2 B
A 9.0 V battery has internal resistance 1.0 Ω. The greatest power it can deliver to an external resistor is about
a) 81 W
b) 20 W
c) 40 W
d) 9.0 W
sol:
$\mathcal E^2/4r=81/4=20$ W, reached with a 1.0 Ω load.
check: 81/4 ~ 20.25
?end

?mc d2 D
A 12 V ideal battery feeds bulb A in series with bulbs B and C, which are in parallel with each other. All three are identical. Bulb C burns out (becomes a gap). Then
a) A and B both get brighter
b) A and B both get dimmer
c) A gets brighter and B gets dimmer
d) A gets dimmer and B gets brighter
sol:
Before: total resistance $1.5R$, so A has 8 V and B has 4 V. After: $2R$ in total, with 6 V each. A drops from 8 V to 6 V and B rises from 4 V to 6 V.
check: 12*(0.5/1.5) ~ 4
?end

?fr d2
A 12 V battery and a 10 V battery, each with internal resistance 1.0 Ω, are connected in parallel (positive to positive) across a 5.0 Ω resistor. Find the current in each battery.
ans: 2.0 A from the 12 V battery and zero from the 10 V battery
hint: One unknown node. Write its equation.
sol:
Let the top node be at $V$. Current in = current out:

$$\frac{12-V}{1.0}+\frac{10-V}{1.0}=\frac V{5.0}\ \Rightarrow\ V=10\text{ V}$$

The resistor takes 2.0 A, all from the 12 V battery. The weaker battery is doing nothing, and with a larger load resistor it would be **charged** by the stronger one.
check: 22/2.2 ~ 10
?end

?fr d3
A bridge has 1.0 Ω (upper left), 2.0 Ω (lower left), 2.0 Ω (upper right) and 1.0 Ω (lower right), with a 1.0 Ω resistor joining the two midpoints. 10 V is applied from top to bottom. Find the current in the middle resistor and the total resistance.
!fig bridge
ans: 1.43 A; 1.40 Ω
hint: Call the midpoints A and B. The network looks the same upside down with left and right swapped, so V_B = 10 − V_A.
sol:
At A: $\dfrac{10-V_A}{1}=\dfrac{V_A}{2}+\dfrac{V_A-V_B}{1}$. With $V_B=10-V_A$ this becomes $20=3.5V_A$, so $V_A=5.71$ V and $V_B=4.29$ V.

The middle current is $1.43$ A, from A to B. Total current: $\dfrac{4.29}{1}+\dfrac{5.71}{2}=7.14$ A, so $R_{eq}=1.40$ Ω.
check: 2*20/3.5-10 ~ 1.43
check: 10/((10-20/3.5)+(20/3.5)/2) ~ 1.40
?end

?fr d1
A copper wire of cross-section 1.0 mm² carries 5.0 A. Copper has $8.5\times10^{28}$ free electrons per cubic metre. How long does an electron take to drift along 2.0 m of wire? Why does a lamp still light at once?
ans: about 1.5 hours
hint: $I=nAqv_d$.
sol:
$v_d=\dfrac{5.0}{8.5\times10^{28}(10^{-6})(1.6\times10^{-19})}=3.7\times10^{-4}$ m/s, so 2.0 m takes $5.4\times10^3$ s, or 1.5 h.

The electrons are everywhere in the wire already. Closing the switch sends a change in the electric field along it at nearly the speed of light, and all of them start moving almost together.
check: 2/(5/(8.5e28*1e-6*1.6e-19))/3600 ~ 1.51
?end

?mc d2 D
Three 6.0 Ω resistors form a triangle. The equivalent star, joined at a centre point, has three resistors of
a) 18 Ω
b) 6.0 Ω
c) 3.0 Ω
d) 2.0 Ω
sol:
$R/3$. Check between two corners: the triangle gives $6\parallel12=4.0$ Ω and the star gives $2.0+2.0$.
check: 1/(1/6+1/12) ~ 4
?end

?mc d2 B
A 9.0 V battery (internal resistance 1.0 Ω) and a 1.5 V battery (0.50 Ω) are in series with a 6.0 Ω resistor, but the small one is the wrong way around. The current is
a) 1.4 A
b) 1.0 A
c) 1.2 A
d) 0.83 A
sol:
The emfs oppose: 7.5 V. The resistances all add: 7.5 Ω.
check: 7.5/7.5 ~ 1
?end

=== e3
title: Capacitors and RC circuits
goal: Know the state of a capacitor at the first instant and after a long time, and what happens in between.
read: 12
---
### Basics

$$C=\frac QV,\qquad C=\frac{\kappa\varepsilon_0A}{d},\qquad U=\tfrac12CV^2=\frac{Q^2}{2C}$$

The field between the plates is $E=V/d=\sigma/\kappa\varepsilon_0$. Capacitors combine the opposite way from resistors: in **parallel** add $C$, in **series** add $1/C$. Series capacitors that start uncharged hold equal charge, so the **smallest** one gets the most voltage.

### Battery connected or not?

When something changes (plates moved, dielectric inserted), first decide what is fixed:

- Still connected to the battery: **$V$ is fixed**, use $\tfrac12CV^2$.
- Disconnected: **$Q$ is fixed**, use $Q^2/2C$.

The two cases often give opposite answers for the energy.

The plates attract each other with $F=\dfrac{Q^2}{2\varepsilon_0A}$. The factor of 2 is there because each plate feels only the **other** plate's field.

### The two-snapshot method

Most circuit questions with a switch only ask about two moments.

| Capacitor | Just after switching | After a long time |
|---|---|---|
| Uncharged | acts like a **wire** | acts like a **gap** |
| Already charged to $V_0$ | acts like a battery of $V_0$ | acts like a **gap** |

The voltage on a capacitor can't jump. The current can.

### In between

$$V(t)=V_{\text{final}}+(V_{\text{start}}-V_{\text{final}})\,e^{-t/\tau},\qquad\tau=R_{\text{eq}}C$$

$R_{eq}$ is the resistance seen by the capacitor with the batteries replaced by wires. After $\tau$, 37% of the change remains. After $5\tau$, less than 1%.

!fig rc | Find the first-instant and long-time values separately, then join them with one exponential.

### Where the energy goes

Charging from a battery takes $CV^2$ out of the battery but stores only $\tfrac12CV^2$. The other half is always lost in the resistance, whatever its value.

:::ex Sharing charge
A capacitor $C$ at voltage $V$ is connected to an identical uncharged one. Charge is conserved, so each ends at $V/2$. The energy falls from $\tfrac12CV^2$ to $2\cdot\tfrac12C(V/2)^2=\tfrac14CV^2$. Half is gone, just as in a sticking collision.
:::

:::trap
Don't combine capacitors as series or parallel if they start with different charges. Use charge conservation on each isolated piece of the circuit instead.
:::

### Also worth knowing

- **A slab is pulled into a charged capacitor.** At fixed voltage the force is $F=\tfrac12V^2\dfrac{dC}{dx}=\dfrac{\varepsilon_0(\kappa-1)wV^2}{2d}$ for plates of width $w$. The same force lifts a liquid up between the plates.
- **Draining at constant current** isn't exponential: $\Delta V=It/C$, a straight line. This is how you find how long a capacitor can run a device that needs a minimum voltage.

?mc d2 B
A charged capacitor is disconnected from its battery, and its plates are pulled apart to twice the distance. The energy stored
a) halves
b) doubles
c) stays the same
d) becomes four times as large
sol:
$Q$ is fixed and $C$ halves, so $Q^2/2C$ doubles. The extra energy is the work you did pulling the plates apart.
?end

?mc d2 C
A capacitor stays connected to a battery while a slab with $\kappa=3$ is slid in to fill the gap. The charge and the stored energy become
a) the same and one third
b) three times and the same
c) three times and three times
d) three times and nine times
sol:
$V$ is fixed and $C$ triples, so $Q=CV$ and $\tfrac12CV^2$ both triple.
?end

?mc d1 A
Uncharged capacitors of 2.0 µF and 3.0 µF are connected in series across 12 V. The voltage on the 2.0 µF capacitor is
a) 7.2 V
b) 4.8 V
c) 6.0 V
d) 12 V
sol:
They hold equal charge, so voltages are in the ratio $3:2$, and the smaller capacitor gets $\tfrac35(12)=7.2$ V.
check: 12*3/5 ~ 7.2
?end

?mc d1 D
A 47 µF capacitor discharges through 10 kΩ. The time for its voltage to fall to 1% of its starting value is about
a) 0.47 s
b) 0.94 s
c) 1.1 s
d) 2.2 s
sol:
$\tau=0.47$ s and $t=\tau\ln100=4.6\tau=2.2$ s.
check: 0.47*log(100) ~ 2.16
?end

?mc d2 B
A battery $\mathcal E$ is connected through a switch and resistor $R_1$ to a capacitor. A second resistor $R_2$ is in parallel with the capacitor. Long after the switch is closed, the capacitor's voltage is
a) $\mathcal E$
b) $\mathcal E\dfrac{R_2}{R_1+R_2}$
c) $\mathcal E\dfrac{R_1}{R_1+R_2}$
d) 0
sol:
The capacitor becomes a gap, so current flows only through $R_1$ and $R_2$ in series. The capacitor has the same voltage as $R_2$.
?end

?fr d2
In the circuit above, $\mathcal E=12$ V, $R_1=2.0$ kΩ, $R_2=4.0$ kΩ and $C=100$ µF, initially uncharged. Find (a) the battery current just after closing, (b) the battery current after a long time, (c) the capacitor voltage at $t=0.10$ s.
ans: (a) 6.0 mA, (b) 2.0 mA, (c) 4.2 V
hint: For the time constant, replace the battery by a wire. Which resistors does the capacitor see?
sol:
(a) The capacitor acts like a wire and shorts out $R_2$: $12/2000=6.0$ mA.

(b) The capacitor is a gap: $12/6000=2.0$ mA.

(c) The final voltage is 8.0 V. Seen from the capacitor, $R_1$ and $R_2$ are in parallel: 1.33 kΩ, so $\tau=0.133$ s. $V=8.0\left(1-e^{-0.75}\right)=4.2$ V.
check: 8*(1-exp(-0.1/(1e-4*8e6/6e3))) ~ 4.22
?end

?fr d1
A 6.0 µF capacitor charged to 100 V is disconnected and then joined to an uncharged 3.0 µF capacitor. Find the final voltage and the energy lost.
ans: 66.7 V; 0.010 J
hint: Charge is conserved. Energy isn't.
sol:
$Q=600$ µC over 9.0 µF gives 66.7 V. Energy before: $\tfrac12(6.0\times10^{-6})(10^4)=0.030$ J. After: $\tfrac12(9.0\times10^{-6})(66.7)^2=0.020$ J. The lost 0.010 J becomes heat and a spark.
check: 600/9 ~ 66.7
check: 0.03-0.5*9e-6*(600/9)**2 ~ 0.01
?end

?fr d3
Two plates of area 0.010 m² are 1.0 mm apart in air, connected to 500 V. (a) Find the force between them. (b) Using energy, show where the factor of ½ in $F=Q^2/2\varepsilon_0A$ comes from.
ans: 0.011 N
hint: For (b), keep Q fixed and write the stored energy as a function of the separation x.
sol:
(a) $F=\dfrac{\varepsilon_0AV^2}{2d^2}=\dfrac{8.85\times10^{-12}(0.010)(500)^2}{2(10^{-3})^2}=0.011$ N.

(b) With $Q$ fixed, $U(x)=\dfrac{Q^2x}{2\varepsilon_0A}$. Pulling the plates apart by $dx$ takes work $F\,dx=dU$, so $F=\dfrac{Q^2}{2\varepsilon_0A}$.

If you try the same thing at constant $V$, $\tfrac12CV^2$ **falls** as $x$ grows. That doesn't mean the plates repel: the battery also does work, and you have to count it.
check: 8.85e-12*0.01*500**2/(2*1e-6) ~ 0.0111
?end

?mc d1 C
A 10 F capacitor charged to 5.0 V supplies a device with a constant 0.50 A. The device stops working below 3.0 V. It runs for
a) 10 s
b) 20 s
c) 40 s
d) 100 s
sol:
$t=\dfrac{C\,\Delta V}I=\dfrac{10(2.0)}{0.50}=40$ s. At constant current the voltage falls in a straight line.
check: 10*2/0.5 ~ 40
?end

?mc d2 A
A plastic slab is held partway between the plates of a capacitor that stays connected to a battery. When released, the slab
a) is pulled farther in
b) is pushed out
c) stays where it is, since it's neutral
d) moves only if it carries charge
sol:
The plates attract the opposite charge on the slab's surfaces near the edge. The same happens with the battery disconnected.
?end

=== e4
title: Magnetic forces and fields
goal: Handle circular and helical paths, forces on currents, and fields of simple wires.
read: 11
---
### Force on a charge

$\vec F=q\vec v\times\vec B$ is always perpendicular to the velocity, so a magnetic field changes direction but **never speed**. In a uniform field at right angles to $\vec v$,

$$r=\frac{mv}{qB}=\frac{\sqrt{2mK}}{qB},\qquad T=\frac{2\pi m}{qB}$$

The period doesn't depend on speed. If $\vec v$ has a component along $\vec B$, that part is unchanged and the path is a helix. The perpendicular part sets the radius and the parallel part sets the pitch, $v_\parallel T$.

**Velocity selector:** crossed $\vec E$ and $\vec B$ pass only $v=E/B$, whatever the charge or mass.

!fig spec | A velocity selector followed by a half-turn. Heavier ions land farther out.

### Force on a current

$\vec F=I\vec L\times\vec B$. For a bent wire in a uniform field, use the straight line between its ends. A closed loop feels no net force in a uniform field, but it feels a torque $\tau=NIAB\sin\theta$.

### Fields made by currents

| Source | Field |
|---|---|
| Long straight wire, distance $r$ | $\mu_0I/2\pi r$ |
| Centre of a circular loop | $\mu_0I/2R$ |
| Arc of angle $\phi$, at its centre | $\dfrac{\mu_0I}{2R}\cdot\dfrac{\phi}{2\pi}$ |
| Inside a long solenoid | $\mu_0nI$ |
| Straight wire pointing at the point | 0 |

Parallel currents **attract** and opposite currents repel, which is the reverse of charges.

### Hall effect

Moving charges in a strip are pushed sideways until the electric field they build up balances the magnetic force. With $n$ carriers per volume and thickness $t$ along $\vec B$,

$$V_H=\frac{IB}{nqt}$$

Its **sign** shows whether the carriers are positive or negative. Fewer carriers give a larger voltage, which is why sensors use semiconductors.

### Materials

Iron is strongly attracted to magnets and concentrates field lines inside itself. Copper, aluminium and plastic barely respond to a **steady** field. A moving or changing field is different, since it induces currents; that's the next lesson.

:::ex Half a turn and two leads
A wire comes in from far away, goes around a semicircle of radius $R$, and leaves straight out along the same line. The straight parts point directly at the centre, so they give no field there. The field is half that of a full loop: $B=\mu_0I/4R$.
:::

:::trap
Check the sign of the charge last. Do the right-hand rule for a positive charge, then reverse the answer for an electron.
:::

### Also worth knowing

- **Force between long parallel wires,** per metre: $\dfrac FL=\dfrac{\mu_0I_1I_2}{2\pi d}$. With three or more wires, add the forces as vectors.

?mc d2 A
A proton and an alpha particle ($4m$, $2q$) with the **same kinetic energy** move at right angles to the same magnetic field. The ratio of their radii, proton to alpha, is
a) 1
b) 1/2
c) 2
d) $1/\sqrt2$
sol:
$r=\sqrt{2mK}/qB$. For the alpha, $\sqrt4/2=1$ times the proton's value.
check: sqrt(4)/2 ~ 1
?end

?mc d2 C
Two long parallel wires carry equal currents in **opposite** directions. At the midpoint between them the field is
a) zero, and the wires attract
b) zero, and the wires repel
c) twice that of one wire, and the wires repel
d) twice that of one wire, and the wires attract
sol:
On the line between them the two fields point the same way, so they add. Opposite currents repel.
?end

?mc d1 B
A current loop is placed at an angle in a **uniform** magnetic field. The field exerts on it
a) a net force but no torque
b) a torque but no net force
c) both a net force and a torque
d) neither
sol:
Forces on opposite sides cancel, but they act along different lines. A net force needs a non-uniform field, such as the field near a bar magnet.
?end

?mc d3 D
An electron moves at $2.0\times10^6$ m/s at 60° to a uniform 0.10 T field. How far does it advance along the field in each turn?
a) 0.10 mm
b) 0.18 mm
c) 0.62 mm
d) 0.36 mm
sol:
$T=\dfrac{2\pi m}{eB}=3.58\times10^{-10}$ s and $v_\parallel=2.0\times10^6\cos60^\circ=1.0\times10^6$ m/s. The pitch is $3.6\times10^{-4}$ m.
check: 2e6*0.5*2*pi*9.11e-31/(1.6e-19*0.1)*1e3 ~ 0.358
?end

?mc d1 B
A charged particle moves through a region and its speed increases. The region must contain
a) a magnetic field
b) an electric field
c) both an electric and a magnetic field
d) a changing particle mass
sol:
A magnetic force does no work. Only an electric field (including one induced by a changing magnetic field) can change the speed.
?end

?fr d2
Two parallel rails 20 cm apart slope at 30° to the horizontal. A 50 g rod rests across them in a **vertical** field of 0.50 T. With no friction, what current holds the rod still?
ans: 2.8 A
hint: The magnetic force is horizontal. Take components along the slope.
sol:
The force $BIL$ is at right angles to the rod and to the vertical field, so it's horizontal. Along the slope: $BIL\cos30^\circ=mg\sin30^\circ$, so

$$I=\frac{mg\tan30^\circ}{BL}=\frac{0.050(9.81)(0.577)}{0.50(0.20)}=2.8\text{ A}$$
check: 0.05*9.81*tan(radians(30))/(0.5*0.2) ~ 2.83
?end

?fr d2
Singly charged neon ions pass a velocity selector with $E=1.5\times10^5$ V/m and $B=0.30$ T, then enter a 0.50 T field and turn through half a circle onto a detector. How far apart do neon-20 and neon-22 land? (1 u = 1.66 × 10⁻²⁷ kg)
ans: 4.2 cm
hint: The landing points are separated by the difference in **diameters**.
sol:
$v=E/B=5.0\times10^5$ m/s.

$$\Delta x=2\,\Delta r=\frac{2\,\Delta m\,v}{qB}=\frac{2(2)(1.66\times10^{-27})(5.0\times10^5)}{1.6\times10^{-19}(0.50)}=0.042\text{ m}$$
check: 4*1.66e-27*5e5/(1.6e-19*0.5) ~ 0.0415
?end

?fr d2
A copper strip 0.10 mm thick carries 10 A in a 1.0 T field perpendicular to its face. Copper has $8.5\times10^{28}$ electrons per cubic metre. Find the Hall voltage, and explain why practical sensors use semiconductors.
ans: 7.4 µV
hint: Balance $qE=qvB$ and use $I=nAqv$.
sol:
With width $w$: $V_H=vBw$ and $v=\dfrac{I}{nq\,wt}$, so the width cancels.

$$V_H=\frac{IB}{nqt}=\frac{10(1.0)}{8.5\times10^{28}(1.6\times10^{-19})(10^{-4})}=7.4\times10^{-6}\text{ V}$$

A semiconductor has perhaps a million times fewer carriers. They must drift far faster for the same current, so the voltage is far larger and easy to measure.
check: 10/(8.5e28*1.6e-19*1e-4)*1e6 ~ 7.35
?end

?mc d1 B
Two long parallel wires 5.0 cm apart each carry 10 A. The force on each metre of wire is
a) $4.0\times10^{-5}$ N
b) $4.0\times10^{-4}$ N
c) $2.5\times10^{-3}$ N
d) $4.0\times10^{-2}$ N
sol:
$\dfrac{\mu_0I_1I_2}{2\pi d}=\dfrac{2\times10^{-7}(100)}{0.050}=4.0\times10^{-4}$ N.
check: 2e-7*100/0.05 ~ 4e-4
?end

=== e5
title: Electromagnetic induction
goal: Turn a changing flux into an emf, a current, a force and an energy balance.
read: 14
---
In class this is mostly hand rules. CAP wants numbers, graphs and energy.

### Faraday and Lenz

$$\Phi=BA\cos\theta,\qquad\mathcal E=-N\frac{d\Phi}{dt}$$

The emf is the **slope** of the flux graph, not its height. The minus sign is Lenz's law: the induced current opposes the **change** in flux, not the flux itself.

To get a direction: (1) which way is the flux, (2) is it growing or shrinking, (3) the induced field opposes that change, (4) right-hand rule for the current.

### Moving conductors

A rod of length $L$ moving at $v$ across field lines has $\mathcal E=BLv$. Only the component of velocity perpendicular to **both** the rod and the field counts. A rod spinning about one end sweeps area at rate $\tfrac12\omega L^2$, so $\mathcal E=\tfrac12B\omega L^2$.

With a closed circuit of resistance $R$, the current $I=BLv/R$ feels a braking force

$$F=BIL=\frac{B^2L^2}{R}v$$

This is drag proportional to speed, so everything from the linear-drag section applies: terminal speed, and an exponential approach with $\tau=mR/B^2L^2$.

!fig rails | A rod falling along vertical rails joined by a resistor. The induced current makes a force that opposes the motion.

:::ex Terminal speed of a falling rod
The rod stops accelerating when $\dfrac{B^2L^2v}R=mg$, so $v_t=\dfrac{mgR}{B^2L^2}$.

Energy gives the same answer faster: at terminal speed, all the gravitational power becomes heat, $mgv=\dfrac{(BLv)^2}R$.
:::

### Rotating coils

A coil of $N$ turns turning at $\omega$ has $\Phi=BA\cos\omega t$ per turn, so $\mathcal E=NBA\omega\sin\omega t$. The emf is greatest when the flux is **zero**. The average power in a resistor is $\dfrac{(NBA\omega)^2}{2R}$, and the agent turning the coil has to supply it.

### Charge that flows

$q=\int I\,dt=\dfrac{\Delta\Phi}R$. The total charge depends only on the change in flux, not on how fast it happens.

### Inductors

An inductor opposes changes in its own current: $\mathcal E=-L\dfrac{dI}{dt}$, with stored energy $\tfrac12LI^2$. Its **current** can't jump.

| Inductor | Just after switching | After a long time |
|---|---|---|
| No current before | acts like a **gap** | acts like a **wire** |

The time constant is $\tau=L/R$. This table is the capacitor table reversed. Pushing an iron core into a coil raises $L$, so the current dips for a moment; pulling it out makes the current rise.

### Eddy currents

A magnet dropped down a copper pipe falls slowly, because the currents induced above and below it both oppose its motion. A lump of plastic falls freely.

:::trap
A loop moving entirely within a **uniform** field has constant flux, so no current flows. Current appears only while the loop enters, leaves, rotates or changes shape, or while the field changes.
:::

### Also worth knowing

- **Coupled coils:** the current in one coil makes flux in the other, so $\mathcal E_2=-M\dfrac{dI_1}{dt}$. A **steady** current in the first coil induces nothing in the second.
- **Transformer:** $\dfrac{V_2}{V_1}=\dfrac{N_2}{N_1}$ and, if ideal, $V_1I_1=V_2I_2$. It works only with changing current.
- A changing magnetic field creates an electric field that runs in **circles** around it, even where there's no wire.

?mc d2 C
A bar magnet falls through a horizontal copper ring. Its acceleration is
a) less than $g$ while it approaches and more than $g$ while it leaves
b) more than $g$ while it approaches and less than $g$ while it leaves
c) less than $g$ both while it approaches and while it leaves
d) always $g$
sol:
The induced current opposes the motion both times: it repels the approaching magnet and attracts the departing one. Anything else would create energy from nothing.
?end

?mc d2 A
The flux through a 2.0 Ω loop changes by 0.60 Wb. The charge that flows around it
a) is 0.30 C, however quickly the change happens
b) is 0.30 C only if the change takes 1 s
c) is 1.2 C
d) is larger if the change is faster
sol:
$q=\Delta\Phi/R=0.30$ C. A faster change gives a bigger current for a shorter time.
check: 0.6/2 ~ 0.3
?end

?mc d2 B
A 0.50 m metal rod spins about one end at 100 rad/s in a 0.20 T field perpendicular to its plane of rotation. The emf between its ends is
a) 1.25 V
b) 2.5 V
c) 5.0 V
d) 10 V
sol:
$\tfrac12B\omega L^2=\tfrac12(0.20)(100)(0.25)=2.5$ V. Using the tip speed for the whole rod gives 5.0 V; the **average** speed is half of that.
check: 0.5*0.2*100*0.25 ~ 2.5
?end

?mc d2 D
A 12 V battery drives a 3.0 Ω resistor in series with a parallel pair: a 6.0 Ω resistor and an ideal inductor. The battery current just after the switch is closed, and after a long time, is
a) 4.0 A, then 1.3 A
b) 0, then 4.0 A
c) 1.3 A, then 1.3 A
d) 1.3 A, then 4.0 A
sol:
At first the inductor is a gap: $12/9.0=1.3$ A. Later it's a wire that shorts out the 6.0 Ω resistor: $12/3.0=4.0$ A.
check: 12/9 ~ 1.333
?end

?mc d1 C
The flux through a coil rises steadily, then falls steadily at the same rate, over and over (a triangle wave). The emf against time is
a) a triangle wave
b) a sine wave
c) a square wave
d) zero
sol:
The emf is the slope of the flux. A triangle wave has slopes of two constant values, equal and opposite.
?end

?fr d2
A 20 g rod slides without friction down vertical rails 40 cm apart, joined at the top by a 0.50 Ω resistor, in a horizontal 0.80 T field perpendicular to the plane of the rails. Find its terminal speed, and check it with energy. Roughly how long does it take to get there?
ans: 0.96 m/s; a few tenths of a second (τ = 0.098 s)
hint: Magnetic force = weight. Compare with linear drag, $b=B^2L^2/R$.
sol:
$$v_t=\frac{mgR}{B^2L^2}=\frac{0.020(9.81)(0.50)}{(0.80)^2(0.40)^2}=0.96\text{ m/s}$$

Energy: $mgv=0.188$ W. Emf $=BLv=0.307$ V, and $\mathcal E^2/R=0.188$ W. They agree.

$\tau=v_t/g=0.098$ s, so it's within 1% after about 0.45 s.
check: 0.02*9.81*0.5/(0.64*0.16) ~ 0.958
check: (0.8*0.4*0.958)**2/0.5 ~ 0.188
?end

?fr d2
A generator coil has 200 turns of area 0.010 m² and spins at 3000 rpm in a 0.050 T field. It's connected to a 10 Ω load; ignore the coil's own resistance. Find the peak emf, the average power, and the average torque needed to keep it spinning.
ans: 31 V, 49 W, 0.16 N·m
hint: Mechanical power in = electrical power out, with P = τω.
sol:
$\omega=314$ rad/s. $\mathcal E_0=NBA\omega=200(0.050)(0.010)(314)=31.4$ V.

$\bar P=\dfrac{\mathcal E_0^2}{2R}=49$ W, and $\bar\tau=\bar P/\omega=0.16$ N·m. With nothing connected, no torque would be needed. The harder the load pulls current, the harder the generator is to turn.
check: 200*0.05*0.01*100*pi ~ 31.4
check: (200*0.05*0.01*100*pi)**2/20 ~ 49.3
check: (200*0.05*0.01*100*pi)**2/20/(100*pi) ~ 0.157
?end

?fr d3
A square loop of side 0.10 m, resistance 0.020 Ω and mass 50 g slides without friction at 2.0 m/s into a region of uniform 0.50 T field perpendicular to the loop. Find its speed once it's completely inside. Show that the change doesn't depend on the entry speed, provided it gets in.
ans: 1.75 m/s
hint: Write $m\,dv=-F\,dt$ with $F=\dfrac{B^2L^2}{R}v$, and use $v\,dt=dx$.
sol:
$$m\,\Delta v=-\frac{B^2L^2}R\int v\,dt=-\frac{B^2L^2}R\cdot L$$

The time drops out, leaving only the distance $L$ over which current flows:

$$|\Delta v|=\frac{B^2L^3}{mR}=\frac{0.25(1.0\times10^{-3})}{0.050(0.020)}=0.25\text{ m/s}$$

So it ends at 1.75 m/s and then moves at constant speed, because the flux no longer changes. On leaving the field it would lose another 0.25 m/s.
check: 2-0.25*1e-3/(0.05*0.02) ~ 1.75
?end

?mc d1 D
Two coils sit side by side. A large, **steady** current flows in the first. The current induced in the second is
a) large and steady
b) small and steady
c) alternating
d) zero
sol:
Only a changing flux induces an emf. Switching the first coil on or off would give a brief pulse.
?end

?mc d1 A
An ideal transformer turns 120 V into 12 V. The 12 V side delivers 5.0 A. The current on the 120 V side is
a) 0.50 A
b) 5.0 A
c) 50 A
d) 10 A
sol:
Power in equals power out: $120I=12(5.0)$.
check: 60/120 ~ 0.5
?end

