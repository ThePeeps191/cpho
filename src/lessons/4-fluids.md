=== f1
title: Fluids at rest and buoyancy
goal: Use pressure and displaced volume to settle any floating, sinking or beaker-on-a-scale question.
read: 11
---
About one question per paper, and almost none of it is in Physics 20 or 30. It's a quick topic to learn well.

### Pressure

$$P=P_0+\rho gh$$

$h$ is the depth below the surface, whatever the container's shape. At the same level in the same connected fluid, the pressure is the same. For a U-tube, pick a level and equate the pressure in both arms.

Water's pressure rises by one atmosphere about every 10 m. The average pressure on a dam wall of depth $h$ is $\tfrac12\rho gh$, so the total force is $\tfrac12\rho gh^2w$.

### Buoyancy

$$F_B=\rho_{\text{fluid}}\,g\,V_{\text{displaced}}$$

- **Floating:** it displaces its own **weight** of fluid. The submerged fraction is $\rho_{\text{object}}/\rho_{\text{fluid}}$.
- **Sunk:** it displaces its own **volume**.

Nearly every "does the water level change?" question comes down to comparing those two lines. A dense object in a boat displaces its weight in water, which is a large volume. Thrown overboard, it displaces only its own volume, so the level **falls**.

Melting ice floating in fresh water leaves the level unchanged, because the ice displaced exactly its own weight.

### Beakers on scales

The scale reads the total downward force on it. If you hang an object from a string in the water, the water pushes up on it with $F_B$, so by Newton's third law the object pushes down on the water with $F_B$ and the scale reading rises by $F_B$. If the object rests on the bottom, the reading rises by its full weight.

!fig beaker | A ball on a string, held under water. The scale reading goes up by the buoyant force.

### Accelerating fluids

Use $\vec g_{\text{eff}}=\vec g-\vec a$. The surface tilts by $\tan\phi=a/g$. In an elevator accelerating upward, the pressures and the buoyant force all grow, but so does the effective weight, so the floating fraction is unchanged.

:::ex Floating between two liquids
A block floats at the boundary between oil ($\rho_1$) above and water ($\rho_2$) below. If a fraction $f$ of its volume is in the water,

$$\rho=f\rho_2+(1-f)\rho_1\quad\Rightarrow\quad f=\frac{\rho-\rho_1}{\rho_2-\rho_1}$$

Compare this with the block floating in water alone, $f=\rho/\rho_2$. Pouring oil on top makes the block **rise** in the water, because the oil also pushes it up.
:::

:::trap
Buoyancy comes from the pressure difference between bottom and top. An object pressed flat on the bottom with no fluid underneath feels no upward force at all. That's the suction you notice with a bath plug.
:::

### Also worth knowing

- Water is slightly compressible, so in the deep ocean the density grows with depth and the pressure rises a little faster than $\rho gh$ with the surface density.

?mc d2 A
A block of ice with a steel bolt frozen inside floats in a glass of water. When the ice melts, the water level
a) falls
b) rises
c) stays the same
d) first rises, then falls back to where it started
sol:
While floating, the ice and bolt displace their total weight of water. After melting, the ice part fills exactly its old share, but the bolt sinks and displaces only its own volume, which is less than its weight in water. The level falls.
?end

?mc d1 C
An object floats in water with 60% of its volume submerged. In oil of density 800 kg/m³ the submerged fraction is
a) 48%
b) 60%
c) 75%
d) 80%
sol:
The density is 600 kg/m³, and $600/800=0.75$.
check: 600/800 ~ 0.75
?end

?mc d2 B
A beaker of water on a scale reads 10.00 N. A 100 cm³ steel ball on a string is lowered in until it's fully submerged but not touching the bottom. The scale now reads
a) 10.00 N
b) 10.98 N
c) 17.65 N
d) 9.02 N
sol:
The reading rises by the buoyant force: $1000(9.81)(1.00\times10^{-4})=0.98$ N. The string supports the rest of the ball's weight.
check: 10+9810*1e-4 ~ 10.98
?end

?mc d2 D
The water behind a straight vertical dam doubles in depth. The total force of the water on the dam becomes
a) the same
b) $\sqrt2$ times as large
c) twice as large
d) four times as large
sol:
Both the average pressure and the wetted area double, so $F\propto h^2$.
?end

?mc d2 B
A toy boat floats in a bucket inside an elevator. The elevator accelerates upward at $0.2g$. The boat
a) sinks slightly deeper
b) floats at the same level
c) rises slightly
d) bobs up and down
sol:
The weight and the buoyant force both scale with $g_{\text{eff}}$, so the submerged volume stays the same.
?end

?fr d2
A gold-silver alloy crown weighs 25.0 N in air and 23.4 N fully submerged in water. Densities are 19 300 kg/m³ for gold and 10 500 kg/m³ for silver. What percentage of the crown's mass is gold?
ans: 72%
hint: The loss of weight gives the volume. Then write one equation for mass and one for volume.
sol:
$V=\dfrac{1.6}{1000(9.81)}=1.631\times10^{-4}$ m³ and $m=25.0/9.81=2.548$ kg, so $\rho=15\,630$ kg/m³.

The volume fraction of gold is $\dfrac{15\,630-10\,500}{19\,300-10\,500}=0.582$. By mass: $0.582\cdot\dfrac{19\,300}{15\,630}=0.72$.
check: ((25/9.81)/(1.6/9810)-10500)/8800*19300/((25/9.81)/(1.6/9810)) ~ 0.72
?end

?fr d2
An open tank is 40 cm long and 25 cm tall, and holds water 15 cm deep. It's on a truck that accelerates forward, along the tank's length. What is the greatest acceleration before water spills?
ans: 4.9 m/s²
hint: The surface tilts about its centre. How much can the back edge rise?
sol:
The water at the back rises by $\tfrac L2\tan\phi=\tfrac L2\dfrac ag$, and it has 10 cm to spare. So $\dfrac ag=\dfrac{10}{20}$ and $a=4.9$ m/s². The front drops by 10 cm and is still 5 cm deep, so the assumption that the surface stays a full straight line holds.
check: 9.81*0.5 ~ 4.905
?end

?fr d2
A weather balloon must lift a 5.0 kg instrument package. The empty balloon has mass 2.0 kg and is filled with helium of density 0.166 kg/m³. Air has density 1.20 kg/m³. Find the smallest radius the balloon can have.
ans: 1.17 m
hint: Each cubic metre lifts (1.20 − 0.166) kg.
sol:
$V=\dfrac{7.0}{1.20-0.166}=6.77$ m³ and $r=\left(\dfrac{3V}{4\pi}\right)^{1/3}=1.17$ m. Using hydrogen would lift only 8% more. What matters is how much air you displace.
check: (3*7/(1.2-0.166)/(4*pi))**(1/3) ~ 1.174
?end

=== f2
title: Flow, drag and surface tension
goal: Use Bernoulli and continuity safely, and know the two bubble formulas and where they come from.
read: 11
---
### Moving fluids

**Continuity:** $A_1v_1=A_2v_2$ for an incompressible fluid. Narrower means faster.

**Bernoulli**, along a streamline in steady flow with no viscosity:

$$P+\tfrac12\rho v^2+\rho gh=\text{constant}$$

It's energy conservation per unit volume. Where the fluid is faster at the same height, its pressure is **lower**. A jet in open air is at atmospheric pressure.

From a small hole a depth $h$ below the surface, $v=\sqrt{2gh}$, the same as if the water had fallen from the surface.

### Viscosity

- A small, slow sphere: $F=6\pi\eta rv$ (Stokes).
- Flow through a thin pipe: $Q\propto\dfrac{r^4\,\Delta P}{\eta L}$ (Poiseuille). The fourth power matters: halve the radius and the flow falls by 16.

For fast, large objects the drag is $\tfrac12C\rho Av^2$ instead. If a question shows drag against speed, check whether the graph is a straight line or a parabola.

### Surface tension

Creating surface costs energy $\gamma$ per unit area. The same number is the force per unit length along an edge. To find the pressure inside a drop, balance the forces on half of it:

$$\Delta P\,(\pi r^2)=\gamma\,(2\pi r)\quad\Rightarrow\quad\Delta P=\frac{2\gamma}{r}\ \text{(drop)},\qquad\Delta P=\frac{4\gamma}{r}\ \text{(soap bubble)}$$

A soap bubble has **two** surfaces, so it gets double. Smaller bubbles have **higher** pressure. Connect a small bubble to a large one and the small one shrinks, feeding the large one.

### Capillary rise

Surface tension pulls up around the tube's edge and holds up a column:

$$2\pi r\gamma\cos\theta=\rho g\pi r^2h\quad\Rightarrow\quad h=\frac{2\gamma\cos\theta}{\rho gr}$$

!fig capillary | Water climbs a thin tube until its weight balances the pull of the surface at the rim.

:::ex Merging soap bubbles
Two soap bubbles of radii $a$ and $b$ merge at constant temperature. The amount of gas is conserved, so

$$\left(P_0+\frac{4\gamma}a\right)a^3+\left(P_0+\frac{4\gamma}b\right)b^3=\left(P_0+\frac{4\gamma}c\right)c^3$$

Since $4\gamma/r$ is only a few pascals against $10^5$, the result is very nearly $c^3=a^3+b^3$. In a vacuum, where $P_0=0$, it would be $c^2=a^2+b^2$ exactly.
:::

:::trap
Anything in free fall has $g_{\text{eff}}=0$, so there is no hydrostatic pressure and no buoyancy. Surface tension still works, which is why falling drops and water on the space station form spheres.
:::

### Also worth knowing

- A stream from a tap gets narrower as it falls, because it speeds up and $Av$ stays constant. The pressure in a free stream is atmospheric everywhere.

?mc d1 D
Water flows through a pipe whose radius narrows to half. In the narrow part the water's speed is
a) half as large
b) the same
c) twice as large
d) four times as large
sol:
The area falls by 4, so the speed rises by 4.
?end

?mc d1 B
Two small holes are made in a tall tank, at depths $h$ and $4h$ below the surface. The water leaves the lower hole faster by a factor of
a) $\sqrt2$
b) 2
c) 4
d) 16
sol:
$v=\sqrt{2gh}$, so four times the depth gives twice the speed.
?end

?mc d2 A
A small soap bubble and a large one are connected by a thin tube. The small bubble
a) shrinks while the large one grows
b) grows until they are equal
c) stays the same size
d) oscillates in size
sol:
$\Delta P=4\gamma/r$ is larger in the small bubble, so air flows from small to large. The equal-size state is unstable.
?end

?mc d2 C
Plaque reduces an artery's radius by 10%. For the same pressure difference, smooth viscous flow falls by about
a) 10%
b) 19%
c) 34%
d) 40%
sol:
$0.90^4=0.656$, a drop of 34%.
check: 1-0.9**4 ~ 0.344
?end

?mc d1 B
A bottle with a hole near its base leaks a stream of water. The bottle is dropped. While it falls freely, the water
a) leaks faster
b) stops leaking
c) leaks at the same rate
d) leaks upward
sol:
Bottle and water fall together, so there is no hydrostatic pressure to push the water out.
?end

?fr d2
A tank of water stands on the ground, filled to height $H=1.0$ m. At what height should a small hole be made so that the stream lands as far away as possible? How far does it go?
ans: At 0.50 m; it lands 1.0 m away
hint: With the hole a depth $h$ below the surface, find the speed and the fall time, then multiply.
sol:
$v=\sqrt{2gh}$ and $t=\sqrt{2(H-h)/g}$, so $x=2\sqrt{h(H-h)}$. The product is largest at $h=H/2$, giving $x=H=1.0$ m. Holes at equal distances above and below the middle land at the same place.
check: 2*sqrt(0.25) ~ 1
?end

?fr d2
A clean glass tube of inner radius 0.25 mm is dipped in water ($\gamma=0.072$ N/m, contact angle 0). How high does the water rise? The surface tension does work $2\pi r\gamma h$. Compare it with the gain in gravitational energy and explain the difference.
ans: 5.9 cm; only half the work becomes gravitational energy
hint: The column's centre of mass is at h/2.
sol:
$h=\dfrac{2(0.072)}{1000(9.81)(2.5\times10^{-4})}=0.0587$ m.

Work done: $2\pi r\gamma h=\rho g\pi r^2h\cdot h=mgh$. Energy gained: $mg\,h/2$. The other half is lost as heat to viscosity while the column overshoots and settles. Charging a capacitor from a battery has the same factor of one half.
check: 2*0.072/(9810*2.5e-4) ~ 0.0587
?end

?fr d3
A mist of 1000 water droplets, each of radius 0.10 mm, merges into one drop. How much energy is released, and how much warmer would the drop get if it kept all of it? ($\gamma=0.072$ N/m)
ans: 8.1 µJ; about 5 × 10⁻⁴ K
hint: Volume is conserved, so the final radius is 10 times larger. Compare surface areas.
sol:
$R=10r=1.0$ mm. The area falls by $4\pi(1000r^2-R^2)=4\pi(10^{-5}-10^{-6})=1.13\times10^{-4}$ m².

$E=\gamma\,\Delta A=8.1\times10^{-6}$ J. The mass is $1000\cdot\tfrac43\pi r^3\rho=4.19\times10^{-6}$ kg, so $\Delta T=\dfrac{8.1\times10^{-6}}{4.19\times10^{-6}(4186)}=4.6\times10^{-4}$ K.
check: 0.072*4*pi*(1e-5-1e-6)*1e6 ~ 8.14
check: 0.072*4*pi*9e-6/(1000*4/3*pi*1e-12*1000*4186) ~ 4.64e-4
?end

?mc d1 B
A smooth stream of water from a tap gets narrower as it falls because
a) air pressure squeezes the lower part harder
b) it speeds up, and the same volume must pass each level every second
c) surface tension increases with speed
d) water gets denser as it falls
sol:
$Av$ is constant. After falling $h$, $v^2=v_0^2+2gh$.
?end

