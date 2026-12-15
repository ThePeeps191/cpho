=== t1
title: Heat, phase changes and expansion
goal: Do heat budgets without assuming the final state, and handle thermal expansion and the forces it causes.
read: 10
---
Thermal expansion and heating curves are a favourite for the **long** problems on CAP, more than their share of the multiple choice suggests.

### Heat budgets

$Q=mc\Delta T$ changes temperature. $Q=mL$ changes phase at constant temperature. For mixtures, don't write one equation and hope:

1. Find the heat **available** from the hot side as it cools to the phase-change temperature.
2. Find the heat **needed** to bring the cold side there, then to melt or boil it.
3. Compare. If there isn't enough to finish the phase change, the final temperature **is** the phase-change temperature.

On a heating curve with constant power $P$, a sloped section has slope $P/mc$ and a flat section lasts $mL/P$. A steeper slope means a smaller heat capacity.

!fig heating | Heating at constant power. Slopes give heat capacities and plateaus give latent heats.

### Phase diagrams

Raising the pressure raises the boiling point of everything. It also raises the melting point of almost everything. **Water is the exception**: ice is less dense than water, so pressure pushes it toward liquid and lowers the melting point. A liquid boils when its vapour pressure equals the pressure around it, which is why water boils below 100 °C on a mountain.

### Expansion

$$\Delta L=\alpha L\,\Delta T,\qquad\Delta A\approx2\alpha A\,\Delta T,\qquad\Delta V\approx3\alpha V\,\Delta T$$

Expansion works like a photo enlargement: holes grow by the same factor as the metal around them.

If a rod is **prevented** from expanding, it is compressed by the strain it would have had:

$$F=EA\alpha\,\Delta T$$

The force doesn't depend on the length. For steel, 40 degrees of blocked expansion gives about 100 MPa.

:::ex Bond energy from latent heat
Vaporising a substance breaks the bonds between its molecules. For water, per molecule,

$$\frac{L_vM}{N_A}=\frac{2.26\times10^6(0.018)}{6.02\times10^{23}}=6.8\times10^{-20}\text{ J}=0.42\text{ eV}$$

Each molecule has about four neighbours, and each bond is shared by two molecules, so there are two bonds per molecule at about 0.21 eV each. This kind of estimate shows up in long problems, and it's only one line.
:::

:::trap
Steam at 100 °C burns far worse than water at 100 °C. Condensing releases $L_v$, which is over five times the heat needed to warm the same water from 0 to 100 °C.
:::

### Also worth knowing

- A thermometer only ever shows **its own** temperature. It also takes some heat from what it measures, which matters for small samples.
- Heat two identical balls, one standing on a table and one hanging from a thread. The standing ball's centre rises as it expands and the hanging one's falls, so the standing one needs very slightly more heat.

?mc d1 B
A steel plate has a circular hole. The plate is heated evenly. The hole
a) shrinks, because the metal expands into it
b) grows
c) stays the same size
d) becomes slightly oval
sol:
Every length in the plate scales by $1+\alpha\Delta T$, including the circumference of the hole. Imagine the disc that was cut out: it would grow, and it would still fit.
?end

?mc d2 A
100 g of ice at 0 °C is put into 200 g of water at 30 °C in an insulated cup. At equilibrium the cup contains
a) ice and water at 0 °C
b) only water at 0 °C
c) only water at 10 °C
d) only water at 20 °C
sol:
The water can give at most $0.200(4186)(30)=25.1$ kJ in cooling to 0 °C. Melting all the ice needs $0.100(334\,000)=33.4$ kJ. There isn't enough, so about 75 g melts and both phases remain at 0 °C.
check: 0.2*4186*30/334000*1000 ~ 75.2
?end

?mc d2 D
How many times more heat does 5 g of steam at 100 °C give to skin at 35 °C than 5 g of water at 100 °C does?
a) 2
b) 4
c) 5.4
d) 9
sol:
Steam gives $L_v+c(65)=2260+272=2532$ kJ/kg and water gives 272 kJ/kg. The ratio is 9.3.
check: (2260+4.186*65)/(4.186*65) ~ 9.3
?end

?mc d1 C
A 25 m steel rail ($\alpha=1.2\times10^{-5}$ /K) goes from −30 °C in winter to +35 °C in summer. Its length changes by
a) 2 mm
b) 9 mm
c) 2 cm
d) 20 cm
sol:
$1.2\times10^{-5}(25)(65)=0.0195$ m.
check: 1.2e-5*25*65 ~ 0.0195
?end

?mc d2 B
The pressure on a mixture of ice and water at 0 °C is increased at constant temperature. What happens?
a) Some water freezes.
b) Some ice melts.
c) Nothing changes, since 0 °C is the melting point.
d) The water boils.
sol:
Higher pressure favours the denser phase, which is liquid water. The melting point drops slightly below 0 °C, so ice at 0 °C melts.
?end

?fr d1
A 1500 W kettle passes 90% of its power to 0.80 kg of water at 20 °C. How long until it boils, and how much longer until half the water has boiled away?
ans: 3.3 min, then another 11 min
hint: Two separate stages with the same power.
sol:
Useful power is 1350 W.

Heating: $\dfrac{0.80(4186)(80)}{1350}=198$ s. Boiling half: $\dfrac{0.40(2.26\times10^6)}{1350}=670$ s.
check: 0.8*4186*80/1350 ~ 198
check: 0.4*2.26e6/1350 ~ 670
?end

?fr d2
A steel ring with an inner diameter of 50.00 mm must fit over a shaft of diameter 50.06 mm. By how much must the ring be heated? After it cools on the shaft, estimate the stress in the ring. Take $\alpha=1.2\times10^{-5}$ /K and $E=2.0\times10^{11}$ Pa, and treat the shaft as rigid.
ans: 100 K; about 2.4 × 10⁸ Pa
hint: After cooling, the ring is held stretched by exactly the strain you created.
sol:
$\Delta T=\dfrac{0.06}{50.00(1.2\times10^{-5})}=100$ K.

The ring stays stretched by a strain of $0.06/50=1.2\times10^{-3}$, so the stress is $E\times$ strain $=2.4\times10^8$ Pa. That's close to the yield stress of mild steel, so a real design would use a smaller difference.
check: 0.06/(50*1.2e-5) ~ 100
check: 2e11*1.2e-3 ~ 2.4e8
?end

?fr d2
A 0.50 kg sealed sample of an unknown substance is heated at a constant 200 W. It warms from 20 °C to 80 °C in 150 s, stays at 80 °C for 400 s, then warms from 80 °C to 120 °C in 200 s. Find the specific heats of the solid and liquid and the latent heat of fusion. 
ans: 1000 J/(kg·K), 2000 J/(kg·K), 1.6 × 10⁵ J/kg
hint: Energy delivered in each stage is power × time.
sol:
Solid: $c=\dfrac{200(150)}{0.50(60)}=1000$ J/(kg·K).

Melting: $L=\dfrac{200(400)}{0.50}=1.6\times10^5$ J/kg.

Liquid: $c=\dfrac{200(200)}{0.50(40)}=2000$ J/(kg·K). The liquid line has the smaller slope, as it should.
check: 200*150/30 ~ 1000
check: 200*400/0.5 ~ 160000
check: 200*200/20 ~ 2000
?end

?mc d1 B
A thin glass thermometer at 20 °C is put into a teaspoon of water at 60 °C. Once it settles, it reads
a) exactly 60 °C
b) a little below 60 °C, which is the real temperature of the water by then
c) a little below 60 °C, which is an error, since the water is still at 60 °C
d) 40 °C
sol:
The thermometer takes heat from the water until they match. It correctly shows the new shared temperature. With a large pot the difference would be too small to notice.
?end

=== t2
title: Gases and kinetic theory
goal: Move between PV = nRT and the motion of molecules, including connected containers and leaks.
read: 10
---
### The gas law in useful forms

$$PV=nRT=Nk_BT,\qquad\rho=\frac{PM}{RT}$$

with $M$ the molar mass in kg/mol. Always use kelvin and absolute pressure.

For connected containers, pressure is the same everywhere but temperature need not be. Conserve **moles**:

$$n=\sum_i\frac{PV_i}{RT_i}$$

In a mixture, each gas acts as if it were alone. Total pressure is the sum of the partial pressures.

### What temperature means

$$\tfrac12m\overline{v^2}=\tfrac32k_BT,\qquad v_{\text{rms}}=\sqrt{\frac{3RT}{M}},\qquad P=\tfrac13\rho\,\overline{v^2}$$

At the same temperature **all** gases have the same average kinetic energy per molecule. Light molecules are just faster. At room temperature $k_BT\approx\frac1{40}$ eV, and nitrogen moves at about 500 m/s.

Internal energy is $\tfrac f2nRT$, with $f=3$ for monatomic gases and $f=5$ for diatomic gases near room temperature. An equivalent form saves time: $U=\tfrac f2PV$.

### Leaks

Molecules escape through a tiny hole at a rate proportional to their speed, so to $1/\sqrt M$. Light gases leak faster. Fast molecules also escape more often than slow ones, so the escaping gas carries more than its share of energy and the remaining gas cools.

### Real gases

The van der Waals equation is

$$\left(P+\frac{an^2}{V^2}\right)(V-nb)=nRT$$

The $a$ term accounts for attraction between molecules and $b$ for their size. If a question gives an unfamiliar equation of state, read points off the graph and substitute. You don't need to have seen it before.

:::ex The mass of the atmosphere
The pressure at the ground holds up all the air above it. So

$$m=\frac{P_0\cdot4\pi R^2}{g}=\frac{1.01\times10^5(5.1\times10^{14})}{9.81}=5.3\times10^{18}\text{ kg}$$

There's no need for density, temperature or height.
:::

:::trap
If you heat a room with a gap under the door, the **energy of the air in the room doesn't change**. $U=\tfrac52PV$, and both $P$ and $V$ are fixed. The air gets warmer, but some of it leaves.
:::

### Also worth knowing

- Put a glass of warm air upside down in a dish of water. As the air cools its pressure falls, and the **atmosphere** pushes water up inside.

?mc d1 A
Helium (4 g/mol) and oxygen (32 g/mol) are at the same temperature. The ratio of their rms speeds, helium to oxygen, is
a) 2.8
b) 8.0
c) 1.0
d) 0.35
sol:
$\sqrt{32/4}=\sqrt8=2.83$.
check: sqrt(8) ~ 2.83
?end

?mc d1 C
A sealed rigid container of gas is heated from 27 °C to 127 °C. Its absolute pressure increases by a factor of
a) 4.7
b) 2.0
c) 1.33
d) 1.15
sol:
$400/300=1.33$. Using Celsius gives 4.7.
check: 400/300 ~ 1.333
?end

?mc d3 D
A room isn't airtight. A heater warms the air from 10 °C to 20 °C. The total internal energy of the air **in the room**
a) rises by about 3.5%
b) falls by about 3.5%
c) rises by the heat supplied
d) doesn't change
sol:
$U=\tfrac52nRT=\tfrac52PV$. The pressure stays at atmospheric and the volume is fixed. The heat supplied ends up in the air that was pushed outside.
?end

?mc d1 B
The mass of air ($M=0.029$ kg/mol) in a 5 m × 4 m × 3 m room at 20 °C and normal pressure is about
a) 7 kg
b) 72 kg
c) 720 kg
d) 1.2 kg
sol:
$m=\dfrac{PVM}{RT}=\dfrac{1.01\times10^5(60)(0.029)}{8.31(293)}=72$ kg. The density of air, 1.2 kg/m³, is worth remembering.
check: 1.01e5*60*0.029/(8.31*293) ~ 72.2
?end

?mc d2 C
A container holds equal numbers of helium (4 g/mol) and argon (40 g/mol) atoms. They escape into a vacuum through a pinhole. In the first gas to escape, the ratio of helium to argon atoms is about
a) 1
b) 10
c) 3.2
d) 0.32
sol:
The escape rate is proportional to $1/\sqrt M$: $\sqrt{40/4}=3.2$.
check: sqrt(10) ~ 3.16
?end

?fr d2
Two bulbs of volume 1.0 L and 2.0 L are joined by a thin tube and filled with gas at 1.00 atm and 300 K. The larger bulb is heated to 400 K and the smaller is kept at 300 K. Find the final pressure.
ans: 1.20 atm
hint: The total number of moles is fixed, and the pressure is equal in both bulbs.
sol:
$$\frac{P_0(3.0)}{300}=P\left(\frac{1.0}{300}+\frac{2.0}{400}\right)\ \Rightarrow\ P=\frac{0.0100}{0.008333}P_0=1.20\text{ atm}$$

Some gas moves from the hot bulb to the cold one.
check: (3/300)/(1/300+2/400) ~ 1.2
?end

?fr d2
An air bubble leaves the bottom of a 25 m deep lake, where the water is at 6 °C, and reaches the surface, where it is 18 °C. By what factor does its volume grow?
ans: 3.6
hint: $P_{\text{bottom}}=P_0+\rho gh$, and $PV/T$ is constant.
sol:
$P=1.01\times10^5+1000(9.81)(25)=3.46\times10^5$ Pa.

$$\frac{V_2}{V_1}=\frac{3.46}{1.01}\cdot\frac{291}{279}=3.6$$
check: (1.01e5+9810*25)/1.01e5*291/279 ~ 3.58
?end

?fr d3
A body holds an atmosphere for billions of years only if its escape speed is more than about six times the rms speed of the gas. The Moon's escape speed is 2.38 km/s. Find the highest temperature at which it could keep nitrogen (28 g/mol), and comment.
ans: About 177 K
hint: Set $v_{\text{rms}}=v_{\text{esc}}/6$.
sol:
$$T=\frac{Mv_{\text{rms}}^2}{3R}=\frac{0.028(397)^2}{3(8.31)}=177\text{ K}$$

The sunlit Moon reaches nearly 400 K, so nitrogen leaks away. Titan has a similar escape speed but sits near 94 K, and it has a thick nitrogen atmosphere.
check: 0.028*(2380/6)**2/(3*8.31) ~ 177
?end

?mc d1 D
A hot, empty glass is placed upside down in a shallow dish of water. As it cools, water rises inside because
a) the glass sucks the water up
b) the trapped air gets denser and pulls on the water
c) the water expands
d) the pressure inside falls and the outside air pushes water in
sol:
Cooling at nearly constant volume lowers the pressure. Nothing pulls; the atmosphere pushes.
?end

=== t3
title: First law, processes and engines
goal: Read any P-V, V-T or P-T diagram, find heat and work for each step, and compute efficiencies.
read: 14
---
### First law

$$\Delta U=Q-W$$

$Q$ is heat **into** the gas and $W$ is work done **by** the gas, which is the area under the curve on a $P$-$V$ diagram. $\Delta U$ depends only on the temperature change: $\Delta U=\tfrac f2nR\Delta T=\tfrac f2\Delta(PV)$.

Molar heat capacities are $C_V=\tfrac f2R$ and $C_P=C_V+R$. Heating at constant pressure takes more heat because the gas also does work. $\gamma=C_P/C_V$ is $\tfrac53$ for monatomic and $\tfrac75$ for diatomic gases.

### The four standard processes

| Process | Constant | Work by gas | Heat in |
|---|---|---|---|
| Constant volume | $P/T$ | 0 | $nC_V\Delta T$ |
| Constant pressure | $V/T$ | $P\Delta V$ | $nC_P\Delta T$ |
| Isothermal | $PV$ | $nRT\ln(V_2/V_1)$ | same as the work |
| Adiabatic | $PV^\gamma$ | $-\Delta U$ | 0 |

For adiabatic changes, $TV^{\gamma-1}$ is also constant. An adiabat is steeper than an isotherm, because the gas cools as it expands.

!fig pv | Expansions from the same starting point. Adiabatic is the steepest.

For an odd process such as $PV^n=$ const, use $PV=nRT$ to eliminate $P$: $T\propto PV\propto V^{1-n}$.

### Reading other diagrams

On a $V$-$T$ graph, a straight line through the origin is constant pressure. If the point is above such a line the pressure is lower. Trace each step and ask what $P$ does before drawing the $P$-$V$ version.

### Cycles and efficiency

Around a closed cycle $\Delta U=0$, so net work = net heat = enclosed area. Clockwise is an engine.

$$\eta=\frac{W_{\text{net}}}{Q_{\text{in}}}$$

$Q_{\text{in}}$ is only the heat that flows **in**. No engine between two temperatures can beat

$$\eta_{\text{Carnot}}=1-\frac{T_C}{T_H}$$

A refrigerator runs the cycle backwards. The best possible performance is $\dfrac{Q_C}{W}=\dfrac{T_C}{T_H-T_C}$.

:::ex A rectangular cycle
A monatomic gas goes around a rectangle between $(P_0,V_0)$ and $(2P_0,2V_0)$. Find the efficiency.

Work is the area, $P_0V_0$. Heat enters on the way up (constant volume) and on the way right (constant pressure):

$$Q_{\text{in}}=\tfrac32(P_0)V_0+\tfrac52(2P_0)V_0=6.5\,P_0V_0$$

So $\eta=1/6.5=15\%$. The temperature ranges from $T_0$ to $4T_0$, where a Carnot engine would reach 75%. Real cycles are far below Carnot because most of the heat enters at temperatures below $T_H$.
:::

:::trap
A gas that expands freely into a vacuum does no work, since nothing is being pushed. If it's insulated, $\Delta U=0$ and its temperature doesn't change. It is adiabatic, but $PV^\gamma$ does **not** apply, because the process isn't gradual.
:::

?mc d2 C
Equal amounts of a monatomic gas receive the same heat, one at constant volume and one at constant pressure. The ratio of the temperature rises, constant volume to constant pressure, is
a) 1
b) 3/5
c) 5/3
d) 7/5
sol:
$\Delta T=Q/nC$, so the ratio is $C_P/C_V=5/3$.
?end

?mc d1 A
An insulated container is split in two by a thin wall. One half holds an ideal gas and the other is empty. The wall is removed. The gas's temperature
a) stays the same
b) falls, because the gas expands
c) rises
d) falls to half
sol:
There is no heat and no work, so the internal energy and the temperature stay the same.
?end

?mc d2 B
An ideal gas expands so that $PV^2$ stays constant. When its volume doubles, its absolute temperature
a) stays the same
b) halves
c) doubles
d) falls to a quarter
sol:
$T\propto PV=\dfrac{PV^2}{V}\propto\dfrac1V$, so it halves.
?end

?mc d2 D
A Carnot engine runs between 600 K and 300 K. Which change raises its efficiency the most?
a) Raise the hot side by 50 K.
b) Raise both by 50 K.
c) Both single changes of 50 K have the same effect.
d) Lower the cold side by 50 K.
sol:
Raising $T_H$: $1-300/650=54\%$. Lowering $T_C$: $1-250/600=58\%$. Raising both gives 46%. Lowering the cold side always wins for equal steps.
check: 1-300/650 ~ 0.538
check: 1-250/600 ~ 0.583
?end

?mc d2 A
A diesel engine compresses air at 300 K to 1/18 of its volume so fast that no heat escapes. With $\gamma=1.40$ the final temperature is about
a) 950 K
b) 540 K
c) 5400 K
d) 420 K
sol:
$T_2=300(18)^{0.40}=953$ K, hot enough to ignite fuel without a spark.
check: 300*18**0.4 ~ 953
?end

?fr d2
Two moles of a monatomic gas at 300 K double their volume isothermally, then are compressed adiabatically back to the original volume. Find the final temperature and the net work done **by** the gas.
ans: 476 K; −937 J
hint: For the adiabatic step, use $TV^{2/3}$ = const, and work = −ΔU.
sol:
Isothermal work: $nRT\ln2=2(8.31)(300)(0.693)=3456$ J.

Adiabatic: $T_2=300(2)^{2/3}=476$ K, and the work by the gas is $-\tfrac32nR\Delta T=-\tfrac32(2)(8.31)(176)=-4393$ J.

The net is $-937$ J. The gas ends at its original volume but hotter, so work had to be put in.
check: 300*2**(2/3) ~ 476
check: 2*8.31*300*log(2)-1.5*2*8.31*300*(2**(2/3)-1) ~ -937
?end

?fr d2
A freezer is kept at −18 °C in a 25 °C kitchen. Heat leaks in at 60 W. What is the least electrical power that could keep it cold? The real freezer moves 2.0 J of heat per joule of electricity. How much heat does it release into the kitchen each second?
ans: 10 W minimum; 90 W released
hint: Use absolute temperatures: 255 K and 298 K.
sol:
$P_{\min}=60\cdot\dfrac{298-255}{255}=10$ W.

The real one draws $60/2.0=30$ W and dumps $60+30=90$ W into the room. That's why an open fridge warms a kitchen.
check: 60*43/255 ~ 10.1
check: 60+60/2 ~ 90
?end

?fr d3
A monatomic gas follows a triangular cycle: $A(1.0\times10^5\text{ Pa},1.0\text{ L})\to B(3.0\times10^5\text{ Pa},1.0\text{ L})\to C(1.0\times10^5\text{ Pa},3.0\text{ L})\to A$, all straight lines on a $P$-$V$ diagram. Find the efficiency. Be careful with step BC.
ans: 27%
hint: Along BC, write dQ = (3/2)d(PV) + P dV and find where it changes sign. Heat flows in for only part of that step.
sol:
Work is the triangle's area: $\tfrac12(2.0\times10^5)(2.0\times10^{-3})=200$ J.

**AB:** $Q=\tfrac32V\Delta P=300$ J in.

**BC:** $P=4.0\times10^5-1.0\times10^8V$. Then

$$dQ=\tfrac32\,d(PV)+P\,dV=\left(1.0\times10^6-4.0\times10^8V\right)dV$$

This is positive up to $V=2.5$ L and negative after. The heat in from 1.0 to 2.5 L is

$$\left[10^6V-2\times10^8V^2\right]_{0.0010}^{0.0025}=450\text{ J}$$

**CA:** constant-pressure compression, heat out.

$\eta=\dfrac{200}{300+450}=27\%$. Using the **net** heat for BC (400 J) gives 29%, which is wrong because it hides the 50 J that leaves.
check: 1e6*1.5e-3-2e8*(0.0025**2-0.001**2) ~ 450
check: 200/750 ~ 0.267
?end

?mc d1 A
One mole of a monatomic gas is heated by 10 K at constant pressure. The heat needed is about
a) 208 J
b) 125 J
c) 83 J
d) 291 J
sol:
$\tfrac52R(10)=208$ J. Of this, $\tfrac32R(10)=125$ J becomes internal energy and 83 J becomes work.
check: 2.5*8.31*10 ~ 208
?end

=== t4
title: Heat transfer and radiation
goal: Treat conduction like a circuit, find equilibrium temperatures from radiation balance, and reason about cooling.
read: 11
---
### Conduction is Ohm's law

$$P=\frac{kA\,\Delta T}{d}=\frac{\Delta T}{R_{\text{th}}},\qquad R_{\text{th}}=\frac{d}{kA}$$

Temperature difference plays the part of voltage and heat flow the part of current. Layers on top of each other are in series. A wall and the window next to it are in parallel. In a steady state the same heat flows through every layer, so the biggest temperature drop is across the best insulator.

If a bar's cross-section varies, the heat flow is the same everywhere, so the temperature changes fastest where the bar is **thinnest**.

### Radiation

$$P=\varepsilon\sigma AT^4,\qquad\lambda_{\max}=\frac{2.90\times10^{-3}\text{ m·K}}{T}$$

An object also absorbs from its surroundings, so the net loss is $\varepsilon\sigma A(T^4-T_s^4)$.

### Planet temperatures

A planet absorbs sunlight over its **cross-section** $\pi R^2$ but radiates from its **whole surface** $4\pi R^2$. With solar intensity $S$ and reflected fraction $a$,

$$S(1-a)\pi R^2=4\pi R^2\sigma T^4\quad\Rightarrow\quad T=\left[\frac{S(1-a)}{4\sigma}\right]^{1/4}$$

In terms of the star, $T=T_\star\sqrt{\dfrac{R_\star}{2D}}$ for a black planet at distance $D$. So $T\propto D^{-1/2}$. The planet's size cancels.

:::ex Earth without its greenhouse effect
With $S=1361$ W/m² and $a=0.30$, $T=\left[\dfrac{953}{4(5.67\times10^{-8})}\right]^{1/4}=255$ K, or −18 °C. The real average is about 288 K. The difference is the greenhouse effect.
:::

### Newton's law of cooling

For small differences, heat loss is proportional to the difference from the surroundings, so

$$T-T_s=(T_0-T_s)e^{-t/\tau}$$

In equal times the **difference** shrinks by equal factors. Work with $T-T_s$, never with $T$.

:::trap
No arrangement of lenses or mirrors can heat something above the temperature of the source. If it could, heat would flow from cold to hot without work, and you'd have broken the second law.
:::

### Also worth knowing

- **Convection** carries heat with a moving fluid. In empty space only radiation works, so it's the only way the Earth loses heat.
- **Flicker:** a filament's temperature can't follow 60 Hz current, because its cooling time is too long, so an old bulb glows steadily. An LED has no such delay. It follows the current instantly and, on full-wave rectified 60 Hz AC, blinks 120 times a second.

?mc d1 C
In a cold room, a metal handle feels colder than a wooden one at the same temperature. This is because metal
a) is at a lower temperature
b) has a lower specific heat
c) conducts heat away from your hand faster
d) reflects your body's radiation
sol:
Your skin senses its own temperature, which falls faster when heat is carried away quickly.
?end

?mc d1 D
Two stars have the same radius. One has twice the surface temperature of the other. It radiates how many times as much power?
a) 2
b) 4
c) 8
d) 16
sol:
$P\propto T^4$ at equal area, and $2^4=16$.
?end

?mc d2 B
A fast-rotating planet with no atmosphere is moved to four times its distance from its star. Its equilibrium temperature (in kelvin)
a) falls to one quarter
b) falls to one half
c) falls to $1/\sqrt2$
d) falls to one sixteenth
sol:
The intensity falls by 16, and $T\propto S^{1/4}$, so by a factor of 2.
check: 16**0.25 ~ 2
?end

?mc d2 A
Coffee cools from 90 °C to 60 °C in 10 minutes in a 20 °C room. After another 10 minutes it is at about
a) 43 °C
b) 30 °C
c) 40 °C
d) 45 °C
sol:
The difference goes from 70 to 40, a factor of $4/7$. Another factor of $4/7$ gives $22.9$, so $T=42.9$ °C.
check: 20+40*4/7 ~ 42.9
?end

?mc d2 C
Two rods of the same size are joined end to end. The first has conductivity $k$ and its free end is at 100 °C. The second has conductivity $3k$ and its free end is at 0 °C. In steady state the junction is at
a) 75 °C
b) 50 °C
c) 25 °C
d) 33 °C
sol:
The thermal resistances are in the ratio 3 : 1, so three quarters of the drop is across the first rod. $100-75=25$ °C.
check: 100-75 ~ 25
?end

?fr d2
A house has 100 m² of walls with 15 cm of insulation ($k=0.040$ W/(m·K)) and 10 m² of windows, each square metre with thermal resistance 0.35 K·m²/W. It's −20 °C outside and +20 °C inside. Find the heating power needed. Which matters more, walls or windows?
ans: 2.2 kW; the windows lose slightly more
hint: Walls and windows are in parallel, so add their powers.
sol:
Walls: $\dfrac{0.040(100)(40)}{0.15}=1067$ W. Windows: $\dfrac{10(40)}{0.35}=1143$ W. The total is 2.2 kW. One tenth of the area loses more than half the heat.
check: 0.04*100*40/0.15+10*40/0.35 ~ 2210
?end

?fr d2
A 60 W light bulb's filament runs at 2800 K with emissivity 0.35. Estimate its surface area and the wavelength at which it radiates most. What does that say about its efficiency as a lamp?
ans: about 49 mm²; 1.04 µm, in the infrared
hint: At 2800 K you can ignore what it absorbs from the room.
sol:
$A=\dfrac{60}{0.35(5.67\times10^{-8})(2800)^4}=4.9\times10^{-5}$ m².

$\lambda_{\max}=2.90\times10^{-3}/2800=1.04$ µm. The peak is infrared, so most of the power is heat rather than visible light.
check: 60/(0.35*5.67e-8*2800**4)*1e6 ~ 49.2
check: 2.9e-3/2800*1e6 ~ 1.036
?end

?fr d3
A pond is at 0 °C and the air is at −20 °C. Ice with $k=2.2$ W/(m·K), $\rho=916$ kg/m³ and $L=3.34\times10^5$ J/kg forms on the surface, whose top stays at air temperature. Show that the thickness grows as $\sqrt t$ and find how long it takes to reach 30 cm.
ans: 3.6 days
hint: The heat released by freezing a layer dx must be conducted through the ice already there.
sol:
Per unit area, $\rho L\dfrac{dx}{dt}=\dfrac{k\,\Delta T}{x}$. Separating and integrating, $x^2=\dfrac{2k\Delta T}{\rho L}t$, so $x\propto\sqrt t$.

$$t=\frac{\rho Lx^2}{2k\Delta T}=\frac{916(3.34\times10^5)(0.090)}{2(2.2)(20)}=3.1\times10^5\text{ s}=3.6\text{ days}$$

The first 15 cm takes only a quarter of that time.
check: 916*3.34e5*0.09/(2*2.2*20)/86400 ~ 3.62
?end

?mc d2 C
A filament bulb and a simple LED lamp are both run from full-wave rectified 60 Hz AC. A fast camera shows that
a) both glow steadily
b) both go dark 120 times a second
c) the filament glows almost steadily and the LED goes dark 120 times a second
d) the LED glows steadily and the filament goes dark 60 times a second
sol:
The filament takes far longer than 1/120 s to cool. The LED only emits while current flows, and the current drops to zero twice in each cycle.
?end

