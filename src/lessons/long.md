=== L1
title: The wheel and the hanging weight
topics: r2 s2
time: 30
intro: Rotational dynamics with friction, and a quantity you can only get by comparing theory with measurement.
---
A bicycle wheel of mass 1.8 kg and radius 0.33 m is mounted on a fixed horizontal axle. A light string is wrapped around its hub, which has a radius of 3.0 cm, and a 0.50 kg mass hangs from the string. The mass is released from rest and falls 1.20 m, at which point the string comes off the hub.

?part 5
Estimate the wheel's moment of inertia. State your assumption and say whether your value is too high or too low.
ans: 0.196 kg·m², slightly too high
sol:
Nearly all the mass is in the rim and tire, so treat the wheel as a hoop: $I\approx MR^2=1.8(0.33)^2=0.196$ kg·m². The spokes and hub are closer to the axle, so the true value is a little smaller.
marks: hoop model stated (2), value (2), direction of the error (1)
check: 1.8*0.33**2 ~ 0.196
?end
?part 5
Ignoring friction, how long should the mass take to fall?
ans: 10.3 s
sol:
For the mass: $mg-T=ma$. For the wheel: $Tr=I\dfrac ar$. Adding,

$$a=\frac{mg}{m+I/r^2}=\frac{4.905}{0.50+217.8}=0.0225\text{ m/s}^2$$

and $t=\sqrt{2h/a}=10.3$ s.
marks: both equations with different symbols for T and mg (2), acceleration (2), time (1)
check: sqrt(2.4/(0.5*9.81/(0.5+1.8*0.33**2/0.03**2))) ~ 10.3
?end
?part 5
The measured time is 11.2 s. Assume the axle exerts a constant friction torque and find it.
ans: 0.022 N·m
sol:
$a=2h/t^2=0.01913$ m/s². The tension is $T=m(g-a)=4.895$ N, with torque $Tr=0.1469$ N·m.

The wheel's angular acceleration is $a/r=0.638$ rad/s², which needs $I\alpha=0.1250$ N·m. The difference is friction: $\tau_f=0.022$ N·m.

This is a small difference between two larger numbers, so the uncertainty in $I$ matters a lot here.
marks: measured acceleration (1), tension (1), torque equation with friction (2), value (1)
check: 0.5*(9.81-2.4/11.2**2)*0.03-1.8*0.33**2*2.4/11.2**2/0.03 ~ 0.0219
?end
?part 5
After the string comes off, how many turns does the wheel make before it stops? Sketch angular speed against time from release to rest.
ans: about 36 turns, over 64 s
sol:
At the bottom $\omega=at/r=0.01913(11.2)/0.030=7.14$ rad/s. It then slows at $\tau_f/I=0.111$ rad/s², taking 64 s.

$$\theta=\tfrac12\omega t=\tfrac12(7.14)(64)=229\text{ rad}=36\text{ turns}$$

The sketch is a triangle: a straight rise to 7.1 rad/s over 11.2 s, then a straight, much gentler fall to zero over 64 s.
marks: angular speed at release (1), turns (2), straight-line sketch with correct relative slopes and labels (2)
check: 0.5*7.143**2*0.196/0.02185/(2*pi) ~ 36.4
?end

=== L2
title: Flooding the rink
topics: t1 t3 t4
time: 30
intro: A heat budget, two ways of losing heat, and a heat pump.
---
An outdoor rink of area 600 m² is flooded with a layer of water 1.0 cm deep at 10 °C. The air is at −20 °C. Use $c_w=4186$ and $c_i=2050$ J/(kg·K), $L_f=3.34\times10^5$ J/kg, and $\sigma=5.67\times10^{-8}$ W/(m²·K⁴).

?part 5
How much heat must be removed to turn the water into ice at −5 °C?
ans: 2.3 × 10⁹ J
sol:
The mass is $600(0.010)(1000)=6000$ kg. Per kilogram: $4186(10)+334\,000+2050(5)=386\,100$ J. The total is $2.32\times10^9$ J. Freezing accounts for 87% of it.
marks: mass (1), three terms (3), total (1)
check: 6000*(41860+334000+10250) ~ 2.317e9
?end
?part 6
While freezing, the surface is close to 0 °C. It loses 15 W per square metre per kelvin to the moving air, and it radiates to a clear night sky that acts like a black body at 250 K. Estimate the time needed. Treat the surface as a black body.
ans: about 2.7 hours
sol:
Air: $15(20)=300$ W/m². Radiation: $\sigma(273^4-250^4)=93$ W/m². The total is 393 W/m² over 600 m², or $2.36\times10^5$ W.

$t=2.32\times10^9/2.36\times10^5=9.8\times10^3$ s, or 2.7 h.
marks: air loss (1), net radiation with both temperatures in kelvin (3), time (2)
check: 2.317e9/600/(300+5.67e-8*(273**4-250**4))/3600 ~ 2.73
?end
?part 4
When 5.0 cm of ice has already built up, does the ice itself slow down the loss of heat? Ice conducts 2.2 W/(m·K).
ans: Not much: it can carry 880 W/m² at the full temperature difference
sol:
With a full 20 K across it, the ice could conduct $2.2(20)/0.050=880$ W/m², more than the 300 W/m² that the air can carry away. The air is the main bottleneck, so ice of this thickness slows things only moderately. In series the resistances are $0.050/2.2=0.023$ and $1/15=0.067$ m²·K/W.
marks: conduction estimate (2), comparison with the air (2)
check: 2.2*20/0.05 ~ 880
?end
?part 5
An indoor rink does the same job with a heat pump between −10 °C and 20 °C that reaches 40% of the ideal performance. How much electrical energy does it use, in kWh?
ans: about 180 kWh
sol:
Ideal: $\dfrac{T_C}{T_H-T_C}=\dfrac{263}{30}=8.8$. Real: 3.5.

$W=\dfrac{2.32\times10^9}{3.5}=6.6\times10^8$ J $=184$ kWh.
marks: ideal COP in kelvin (2), 40% applied correctly (1), energy (1), conversion to kWh (1)
check: 2.317e9/(263/30*0.4)/3.6e6 ~ 183.5
?end

=== L3
title: Braking without touching
topics: e5 m2
time: 25
intro: Magnetic drag, from Faraday's law to the passenger's comfort.
---
At the end of a ride, an 800 kg car enters a region with a uniform vertical magnetic field of 1.2 T. A copper plate under the car behaves like a closed loop: its leading edge, 0.50 m wide, cuts the field lines, and the circuit has a total resistance of $2.0\times10^{-4}$ Ω. Assume the edge stays in the field throughout. The car enters at 18 m/s.

?part 6
Show that the braking force is proportional to the speed, and find the constant.
ans: F = bv with b = B²L²/R = 1800 N·s/m
sol:
$\mathcal E=BLv$, $I=BLv/R$ and $F=BIL=\dfrac{B^2L^2}Rv$. By Lenz's law it opposes the motion.

$b=\dfrac{(1.2)^2(0.50)^2}{2.0\times10^{-4}}=1800$ N·s/m.
marks: emf (2), current (1), force (1), direction with a reason (1), value (1)
check: 1.44*0.25/2e-4 ~ 1800
?end
?part 5
Show that the speed falls **linearly with distance**, and find the speed after 6.0 m.
ans: v = v₀ − (b/m)x; 4.5 m/s
sol:
$m\dfrac{dv}{dt}=-bv$. Since $v=\dfrac{dx}{dt}$, this is $m\,dv=-b\,dx$, so $v=v_0-\dfrac bmx$.

With $b/m=2.25$ /s: $18-2.25(6.0)=4.5$ m/s.
marks: equation of motion (1), change of variable (2), linear result (1), value (1)
check: 18-1800/800*6 ~ 4.5
?end
?part 5
Find the greatest deceleration. Suggest one change that would make the ride more comfortable without changing the total stopping distance much.
ans: 40.5 m/s², about 4.1 g, at entry
sol:
$a=bv_0/m=40.5$ m/s² $=4.1g$, at the moment of entry. Making the field weak at the entrance and stronger farther in spreads out the force. The total speed lost is $\int\dfrac{B^2L^2}{mR}\,dx$, so the same distance still works if the **average** of $B^2$ is kept the same.
marks: value (2), where it happens (1), sensible change with a reason (2)
check: 1800*18/800/9.81 ~ 4.13
?end
?part 4
The copper has a mass of 40 kg and specific heat 385 J/(kg·K). Estimate its temperature rise. Why can't this brake hold the car still on a slope?
ans: 8.4 K; no motion means no emf and no force
sol:
All the kinetic energy ends up as heat in the copper: $\tfrac12(800)(18)^2=1.30\times10^5$ J, so $\Delta T=\dfrac{1.30\times10^5}{40(385)}=8.4$ K.

The force is proportional to speed. At rest there is no changing flux, so there is no force. On a slope the car would creep down at a small terminal speed.
marks: energy (1), temperature (1), explanation (2)
check: 0.5*800*324/(40*385) ~ 8.42
?end

=== L4
title: Oil on a puddle
topics: w3 w2
time: 25
intro: Thin-film colours, done carefully from phase flips to viewing angle.
---
A thin film of oil ($n=1.45$) floats on a puddle ($n=1.33$) and is lit by white light.

?part 4
Explain which of the two reflected waves has an extra half-wavelength shift, and write the condition for a bright reflection at normal incidence.
ans: Only the top reflection flips; 2nt = (m + ½)λ
sol:
At the top, light in air reflects from a higher index (1.00 to 1.45), so it flips. At the bottom it goes from 1.45 toward 1.33, a lower index, so there is no flip. One flip in total means the waves add when the extra optical path is a half-odd number of wavelengths: $2nt=(m+\tfrac12)\lambda$.
marks: flip at the top with a reason (1), no flip at the bottom (1), condition (2)
?end
?part 3
Find the smallest thickness that reflects 540 nm green most strongly.
ans: 93 nm
sol:
With $m=0$: $t=\dfrac\lambda{4n}=\dfrac{540}{4(1.45)}=93$ nm.
marks: m = 0 (1), value (2)
check: 540/(4*1.45) ~ 93.1
?end
?part 5
A patch is 280 nm thick. Which visible wavelengths are strongly reflected straight up? What colour does it look?
ans: 541 nm only; green
sol:
$2nt=812$ nm, so $\lambda=\dfrac{812}{m+0.5}=1624,\ 541,\ 325$ nm. Only 541 nm is visible, so the patch looks green.
marks: optical path (1), list of wavelengths (2), selects the visible one and gives the colour (2)
check: 2*1.45*280/1.5 ~ 541
?end
?part 5
You now look at the same patch at 60° from the vertical. What wavelength is strongly reflected?
ans: 434 nm, violet-blue
sol:
Inside the oil $\sin\theta_t=\sin60^\circ/1.45=0.597$, so $\cos\theta_t=0.802$. The optical path difference is $2nt\cos\theta_t=651$ nm. With $m=1$, $\lambda=651/1.5=434$ nm.

The path difference gets **smaller** with tilt, so the colour shifts toward blue.
marks: Snell's law (1), factor cos θt (2), wavelength (1), direction of the shift (1)
check: 2*1.45*280*cos(asin(sin(radians(60))/1.45))/1.5 ~ 434
?end
?part 3
A drop of 0.050 mL makes this film. What area does it cover if it's 280 nm thick everywhere? At the very edge, where the oil thins to nothing, is the film bright or dark?
ans: 0.18 m²; dark
sol:
$A=\dfrac{5.0\times10^{-8}}{2.8\times10^{-7}}=0.18$ m². As $t\to0$ only the flip remains, so the two waves cancel and the edge is dark.
marks: area (2), dark with a reason (1)
check: 5e-8/2.8e-7 ~ 0.179
?end

=== L5
title: Landing on the hill
topics: m1 m2
time: 25
intro: A ski jump as projectile motion on a slope, then a check on whether ignoring air is reasonable.
---
A ski jumper leaves the takeoff horizontally at 26 m/s. The landing hill starts at the takeoff and slopes down at 35°. The jumper and equipment have a mass of 70 kg. Ignore air resistance until part (d).

?part 5
Find the time in the air and the distance down the slope to the landing point.
ans: 3.7 s; 118 m
sol:
On the slope $y=x\tan35^\circ$. With $x=vt$ and $y=\tfrac12gt^2$: $t=\dfrac{2v\tan35^\circ}g=3.71$ s.

Then $x=96.5$ m, and along the slope $x/\cos35^\circ=118$ m.
marks: geometry of the slope (2), time (1), distance along the slope (2)
check: 2*26*tan(radians(35))/9.81 ~ 3.71
check: 26*2*26*tan(radians(35))/9.81/cos(radians(35)) ~ 117.8
?end
?part 5
The impact is set by the velocity component **perpendicular to the slope**. Find it, and find the height of a fall onto flat ground that would feel the same.
ans: 14.9 m/s; 11.3 m
sol:
Use axes along and perpendicular to the slope. Perpendicular to it, the jumper starts at $v\sin35^\circ=14.9$ m/s moving away from the hill with constant acceleration $g\cos35^\circ$ back toward it. By symmetry they return at the same speed, 14.9 m/s.

$h=\dfrac{14.9^2}{2g}=11.3$ m.
marks: component perpendicular to the slope (3), equivalent height (2)
check: 26*sin(radians(35)) ~ 14.9
check: (26*sin(radians(35)))**2/(2*9.81) ~ 11.3
?end
?part 5
At the same speed, what takeoff angle would give the longest jump, and how long would it be?
ans: 27.5° above horizontal; 162 m
sol:
The best direction bisects the angle between the slope and the upward vertical. The slope points 35° below horizontal and vertical is 90° above, so the bisector is at $\tfrac12(90^\circ-35^\circ)=27.5^\circ$ above horizontal.

$$R_{\max}=\frac{v^2}{g(1-\sin35^\circ)}=\frac{676}{9.81(0.426)}=162\text{ m}$$
marks: optimum angle with a reason (3), range (2)
check: 676/(9.81*(1-sin(radians(35)))) ~ 161.6
?end
?part 5
Estimate the drag force during the jump and compare it with the weight. Is it reasonable to ignore air? How do real jumpers land safely?
ans: roughly 300 N against 690 N; no
sol:
Take $v\approx30$ m/s, $\rho=1.2$ kg/m³ and an effective area $CA\approx0.6$ m² (body and skis): $F=\tfrac12(1.2)(0.6)(900)\approx320$ N, nearly half of the weight of 687 N. Ignoring air is poor.

Jumpers lean forward with skis in a V so that the air also gives **lift**. That flattens the path until it runs nearly parallel to the hill, and the perpendicular speed at landing is far below 15 m/s.
marks: reasonable assumptions stated (2), drag estimate (1), conclusion (1), lift and a shallower path (1)
check: 0.5*1.2*0.6*900 ~ 324
?end

=== L6
title: Raising the anchor
topics: f1 t2
time: 25
intro: Buoyancy with a gas that expands as it rises.
---
A diver wants to raise a 250 kg iron anchor (density 7800 kg/m³) from a depth of 30 m, by filling an open-bottomed lifting bag with air. The sea water has density 1025 kg/m³ and temperature 8 °C everywhere. Surface pressure is $1.01\times10^5$ Pa. Ignore the mass of the bag and the air.

?part 5
What volume of air is needed just to lift the anchor off the bottom?
ans: 0.21 m³
sol:
The anchor's weight less its own buoyancy is $250g\left(1-\dfrac{1025}{7800}\right)=217g$. The bag must supply that: $1025\,V=217$ and $V=0.212$ m³.
marks: anchor's own buoyancy included (2), balance (2), value (1)
check: 250*(1-1025/7800)/1025 ~ 0.212
?end
?part 5
The diver's 12 L tank holds air at 200 atmospheres' worth of pressure ($2.0\times10^7$ Pa). What fraction of it is used?
ans: about 36%
sol:
Pressure at 30 m: $1.01\times10^5+1025(9.81)(30)=4.03\times10^5$ Pa.

At the same temperature, compare $PV$: needed $4.03\times10^5(0.212)=8.53\times10^4$ J; available $2.0\times10^7(0.012)=2.4\times10^5$ J. The fraction is 36%.
marks: absolute pressure at depth (2), comparing moles or PV (2), fraction (1)
check: (1.01e5+1025*9.81*30)*0.21185/(2e7*0.012) ~ 0.355
?end
?part 6
The anchor starts to rise. Explain why its motion is now unstable. Find the net upward force when it has risen 10 m, and the acceleration if drag and the motion of the surrounding water are ignored.
ans: about 710 N; 2.8 m/s²
sol:
As the bag rises the pressure falls, the air expands, it displaces more water, and the upward force grows. The higher it goes, the harder it's pushed. If it sinks slightly, the reverse happens.

At 20 m, $P=3.02\times10^5$ Pa and $V=0.212\cdot\dfrac{4.03}{3.02}=0.282$ m³. The extra lift is $1025(9.81)(0.282-0.212)=710$ N, and $a=710/250=2.8$ m/s². The real value is smaller, because water has to be pushed out of the way.
marks: instability explained (2), volume at 20 m (2), net force (1), acceleration (1)
check: 1025*9.81*0.21185*((1.01e5+1025*9.81*30)/(1.01e5+1025*9.81*20)-1) ~ 709
?end
?part 4
How large is the air at the surface? Why do real lifting bags have an open bottom or a release valve? What does this tell a diver about breathing while going up?
ans: 0.84 m³
sol:
$V=0.212\cdot\dfrac{4.03}{1.01}=0.84$ m³, four times as large. A closed bag would burst, so the extra air has to spill out.

A lungful of air taken at 30 m would also expand four times, so divers must keep breathing out as they rise and never hold their breath.
marks: volume (2), reason for the opening (1), breathing (1)
check: 0.21185*(1.01e5+1025*9.81*30)/1.01e5 ~ 0.845
?end

=== L7
title: The defibrillator
topics: e3 e2
time: 25
intro: A capacitor as a short, powerful energy source.
---
A defibrillator stores 200 J in a 32 µF capacitor and discharges it through a patient's chest, which has a resistance of about 50 Ω.

?part 4
Find the voltage and charge on the capacitor.
ans: 3500 V; 0.11 C
sol:
$V=\sqrt{2U/C}=\sqrt{\dfrac{400}{3.2\times10^{-5}}}=3540$ V and $Q=CV=0.113$ C.
marks: energy formula (1), voltage (2), charge (1)
check: sqrt(400/32e-6) ~ 3536
check: 32e-6*sqrt(400/32e-6) ~ 0.113
?end
?part 4
Find the greatest current and the time constant. Sketch the current against time.
ans: 71 A; 1.6 ms
sol:
$I_0=3540/50=71$ A, at the first instant. $\tau=RC=1.6$ ms. The sketch falls exponentially from 71 A, reaching 26 A at 1.6 ms.
marks: current (1), time constant (1), exponential with labelled axes and the value at τ (2)
check: 3535.5/50 ~ 70.7
?end
?part 5
How long does it take to deliver 90% of the energy? What is the average power in that time?
ans: 1.8 ms; 98 kW
sol:
Energy goes as $V^2$, so it falls as $e^{-2t/\tau}$. Setting this to 0.10: $t=\tfrac\tau2\ln10=1.84$ ms.

$180\text{ J}/1.84\text{ ms}=98$ kW, for less than two thousandths of a second.
marks: factor of 2 in the exponent (2), time (2), power (1)
check: 0.8*log(10) ~ 1.842
check: 180/(0.8e-3*log(10))/1e3 ~ 97.7
?end
?part 3
It recharges in 6.0 s from a 12 V battery through a converter that is 80% efficient. What current does it draw?
ans: 3.5 A
sol:
$\dfrac{200}{0.80(6.0)}=41.7$ W, and $41.7/12=3.5$ A.
marks: power with efficiency the right way round (2), current (1)
check: 200/0.8/6/12 ~ 3.47
?end
?part 4
The capacitor's insulating film is 20 µm thick with $\kappa=5.0$. What plate area is needed, and how does it fit in a portable box? What is the electric field in the film?
ans: 14 m²; 1.8 × 10⁸ V/m
sol:
$A=\dfrac{Cd}{\kappa\varepsilon_0}=\dfrac{3.2\times10^{-5}(2.0\times10^{-5})}{5.0(8.85\times10^{-12})}=14.5$ m². Long strips of foil and film are rolled up into a cylinder.

$E=V/d=1.8\times10^8$ V/m. Air breaks down at $3\times10^6$ V/m, so a good solid insulator is essential.
marks: area (2), rolled (1), field (1)
check: 32e-6*20e-6/(5*8.85e-12) ~ 14.46
check: 3535.5/20e-6 ~ 1.768e8
?end

=== L8
title: Letting go of the space elevator
topics: m5 r4
time: 35
intro: Orbits from a rotating tower. The last part is hard.
---
A space elevator is a cable that rises from the equator to far beyond geostationary orbit and turns with the Earth once every 86 164 s. Use $GM=3.986\times10^{14}$ m³/s² and $R=6.37\times10^6$ m.

?part 4
Find the radius $r_g$ at which an object riding on the cable is weightless.
ans: 4.22 × 10⁷ m
sol:
It's weightless where gravity alone supplies the centripetal acceleration: $\dfrac{GM}{r^2}=\omega^2r$, so $r_g=\left(\dfrac{GM}{\omega^2}\right)^{1/3}$ with $\omega=7.292\times10^{-5}$ rad/s. That gives $4.22\times10^7$ m, the geostationary radius.
marks: condition (2), angular speed (1), value (1)
check: (3.986e14/(2*pi/86164)**2)**(1/3) ~ 4.216e7
?end
?part 5
An object is released at rest relative to the cable. From what radius will it just escape the Earth? Express your answer in terms of $r_g$ first.
ans: 2^(1/3) r_g = 5.31 × 10⁷ m
sol:
It leaves at speed $\omega r$. Escape needs $\tfrac12\omega^2r^2=\dfrac{GM}r$, so $r^3=\dfrac{2GM}{\omega^2}=2r_g^3$ and $r=2^{1/3}r_g=5.31\times10^7$ m.
marks: speed (1), escape condition (2), symbolic result (1), value (1)
check: 2**(1/3)*4.2164e7 ~ 5.312e7
?end
?part 5
How much work does the elevator's motor do on each kilogram lifted slowly from the ground to $r_g$? Explain why it's less than the increase in gravitational potential energy.
ans: 4.85 × 10⁷ J/kg (13.5 kWh)
sol:
In the rotating frame the effective weight per kilogram is $\dfrac{GM}{r^2}-\omega^2r$. Integrating,

$$w=GM\left(\frac1R-\frac1{r_g}\right)-\tfrac12\omega^2\left(r_g^2-R^2\right)=5.31\times10^7-0.46\times10^7=4.85\times10^7\text{ J}$$

The second term is energy supplied by the Earth's rotation, through the cable pushing the object sideways. The motor supplies only the rest.
marks: effective weight (2), integral or potential (1), value (1), explanation (1)
check: 3.986e14*(1/6.37e6-1/4.2164e7)-0.5*(2*pi/86164)**2*(4.2164e7**2-6.37e6**2) ~ 4.85e7
?end
?part 6
An object released below $r_g$ falls into an elliptical orbit. Show that its orbit just touches the Earth's surface if it's released at $r$ satisfying $r^3(r+R)=2Rr_g^3$, and solve for $r$ by trial.
ans: 2.98 × 10⁷ m
sol:
The release point is the far end of the ellipse, because the velocity is perpendicular to the radius and slower than circular speed there. Let the near end be at $R$.

Angular momentum: $\omega r\cdot r=v_pR$, so $v_p=\omega r^2/R$.

Energy: $\tfrac12\omega^2r^2-\dfrac{GM}r=\tfrac12\omega^2\dfrac{r^4}{R^2}-\dfrac{GM}R$.

Rearranging, $\tfrac12\omega^2r^2\,\dfrac{(r-R)(r+R)}{R^2}=GM\,\dfrac{r-R}{rR}$. Cancel $(r-R)$ and use $GM=\omega^2r_g^3$:

$$r^3(r+R)=2Rr_g^3$$

Trying values: $r=3.0\times10^7$ gives $9.82\times10^{29}$ against the target $9.55\times10^{29}$; $r=2.98\times10^7$ gives $9.57\times10^{29}$. So $r\approx2.98\times10^7$ m. Anything dropped from lower than this hits the ground or burns up.
marks: identifies the far point (1), angular momentum (1), energy (1), algebra to the stated form (2), numerical solution (1)
check: 2.98e7**3*(2.98e7+6.37e6)/(2*6.37e6*4.2164e7**3) ~ 1.002
?end

=== L9
title: Seeing with electrons
topics: q1 q2 e4 w3
time: 30
intro: An electron microscope, from accelerating voltage to diffraction.
---
An electron microscope accelerates electrons from rest through 100 kV. Use $m_ec^2=511$ keV and $hc=1240$ eV·nm.

?part 5
Find the electron's wavelength without relativity and with it.
ans: 3.88 pm; 3.70 pm
sol:
Without: $pc=\sqrt{2(mc^2)K}=\sqrt{2(511)(100)}=319.7$ keV and $\lambda=\dfrac{1240}{3.197\times10^5}$ nm $=3.88$ pm.

With: $(pc)^2=(K+mc^2)^2-(mc^2)^2=K^2+2Kmc^2$, so $pc=335$ keV and $\lambda=3.70$ pm. Relativity changes it by 5%.
marks: non-relativistic value (2), energy-momentum relation (2), relativistic value (1)
check: 1240/sqrt(2*511e3*1e5)*1e3 ~ 3.88
check: 1240/sqrt(1e10+2*1e5*511e3)*1e3 ~ 3.70
?end
?part 3
Find the electron's speed as a fraction of $c$.
ans: 0.548 c
sol:
$\dfrac vc=\dfrac{pc}E=\dfrac{335}{611}=0.548$. The formula $\tfrac12mv^2=K$ would give $0.63c$.
marks: correct relation (2), value (1)
check: 335/611 ~ 0.548
?end
?part 4
What magnetic field bends the beam in a circle of radius 20 cm?
ans: 5.6 mT
sol:
$r=\dfrac p{eB}$ holds with the relativistic momentum. $p=\dfrac{335\text{ keV}}c=1.79\times10^{-22}$ kg·m/s, so $B=\dfrac p{er}=5.6\times10^{-3}$ T.
marks: p = qBr with relativistic p (2), conversion of units (1), value (1)
check: 335e3/3e8/0.2*1e3 ~ 5.58
?end
?part 4
The beam passes through a crystal whose atomic planes are 0.20 nm apart. How far from the centre is the first diffraction spot on a screen 50 cm away? Why can't an ordinary light microscope resolve these planes?
ans: 9.3 mm
sol:
Small angles: $\theta\approx\lambda/d=0.00370/0.20=0.0185$ rad, and $0.50(0.0185)=9.3$ mm.

Light of 500 nm is thousands of times longer than the spacing. Detail much finer than the wavelength can't be resolved.
marks: angle (2), distance (1), explanation (1)
check: 3.70e-3/0.2*0.5*1e3 ~ 9.25
?end
?part 4
The beam current is 1.0 nA. Find the average distance between electrons along the beam. The diffraction pattern still appears even though the sample is far thinner than this. What does that show?
ans: 2.6 cm
sol:
$\dfrac{1.0\times10^{-9}}{1.6\times10^{-19}}=6.3\times10^9$ electrons per second, moving at $1.64\times10^8$ m/s, so they are 2.6 cm apart. There is almost never more than one electron in the sample at a time. The pattern builds up dot by dot, so each electron interferes with **itself**. It isn't an effect of electrons acting on each other.
marks: rate (1), spacing (1), one at a time (1), conclusion (1)
check: 0.548*3e8/(1e-9/1.6e-19)*100 ~ 2.63
?end

=== L10
title: How long can a drone hover?
topics: m3 s1
time: 25
intro: Momentum flow, power and an optimisation that surprises people.
---
A drone of mass 1.20 kg has four rotors, each of radius 12 cm. Use a simple model: the rotors push a column of air with their total area straight down at speed $v$, starting from still air. Air has density 1.20 kg/m³.

?part 5
Find the speed $v$ needed to hover.
ans: 7.4 m/s
sol:
Momentum given to the air per second: $\dot mv=(\rho Av)v=\rho Av^2$. This equals the weight.

$A=4\pi(0.12)^2=0.181$ m², so $v=\sqrt{\dfrac{mg}{\rho A}}=\sqrt{\dfrac{11.8}{0.217}}=7.4$ m/s.
marks: momentum flow (3), area of four rotors (1), value (1)
check: sqrt(1.2*9.81/(1.2*4*pi*0.0144)) ~ 7.36
?end
?part 5
Find the power given to the air. The battery stores 50 Wh, and half of its energy reaches the air. How long can the drone hover?
ans: 43 W; 35 minutes
sol:
Kinetic energy per second: $\tfrac12\dot mv^2=\tfrac12\rho Av^3=\tfrac12mgv=43$ W.

Useful energy is 25 Wh, so $25/43.3=0.58$ h, or 35 minutes.
marks: power (2), P = ½mgv or equivalent (1), efficiency (1), time (1)
check: 0.5*1.2*9.81*7.363 ~ 43.3
check: 25/43.34*60 ~ 34.6
?end
?part 5
The battery has a mass of 0.30 kg. A second identical battery is added. Does the hovering time double?
ans: No, it rises by a factor of 1.43
sol:
$P=\tfrac12mgv\propto m^{3/2}$. The mass grows from 1.20 to 1.50 kg, so the power grows by $1.25^{3/2}=1.40$ while the energy doubles. The time grows by $2/1.40=1.43$.
marks: scaling with mass (3), result (2)
check: 2/1.25**1.5 ~ 1.431
?end
?part 5
The drone without any battery has mass $m_0$. Show that there is a best battery mass, and find it. What happens if you carry more?
ans: m_b = 2 m₀
sol:
Time $\propto\dfrac{m_b}{(m_0+m_b)^{3/2}}$. Setting the derivative to zero:

$$(m_0+m_b)-\tfrac32m_b=0\quad\Rightarrow\quad m_b=2m_0$$

Beyond that, every extra gram of battery costs more power to lift than it supplies, and the flight gets **shorter**.
marks: expression for time (2), differentiation (2), conclusion (1)
check: 2/3**1.5 ~ 0.3849
?end

=== L11
title: A guitar in the cold
topics: w1 t1 m4
time: 25
intro: Waves on a string meet thermal expansion.
---
The thinnest string of a guitar is steel wire 0.254 mm in diameter with a vibrating length of 65.0 cm, tuned to 329.6 Hz at 20 °C. Steel has density 7850 kg/m³, $E=2.0\times10^{11}$ Pa and $\alpha=1.2\times10^{-5}$ /K.

?part 5
Find the tension in the string and the stress in the steel.
ans: 73 N; 1.4 × 10⁹ Pa
sol:
Mass per length: $\mu=\rho\pi r^2=7850(5.07\times10^{-8})=3.98\times10^{-4}$ kg/m.

$f=\dfrac1{2L}\sqrt{\dfrac T\mu}$ gives $T=4L^2f^2\mu=73$ N. Stress: $T/A=1.4\times10^9$ Pa, not far below the strength of good steel wire.
marks: mass per length (1), frequency formula (1), tension (2), stress (1)
check: 4*0.65**2*329.6**2*7850*pi/4*(0.254e-3)**2 ~ 73.0
check: 4*0.65**2*329.6**2*7850 ~ 1.441e9
?end
?part 6
The guitar is taken outside to −10 °C. The wooden neck barely changes length. Find the new frequency of the string.
ans: 338 Hz
sol:
The string wants to shrink by a strain of $\alpha\Delta T=3.6\times10^{-4}$ but can't, so that much is added to its elastic strain. The original strain is $\dfrac{1.44\times10^9}{2.0\times10^{11}}=7.2\times10^{-3}$.

The tension rises by $\dfrac{3.6\times10^{-4}}{7.2\times10^{-3}}=5.0\%$, and $f\propto\sqrt T$ rises by 2.5%, to 338 Hz.
marks: blocked contraction adds strain (2), original strain (1), tension change (1), square root (1), value (1)
check: 329.6*sqrt(1+3.6e-4/(1.4412e9/2e11)) ~ 337.7
?end
?part 4
Another player's identical guitar is still at 20 °C. What do they hear when both play this string together?
ans: about 8 beats per second
sol:
$337.7-329.6=8.1$ beats per second. The sound is badly out of tune and wobbles quickly. The cold guitar is sharp by a little under half a semitone.
marks: beat frequency (2), describes the sound (1), sharp rather than flat (1)
check: 337.7-329.6 ~ 8.1
?end
?part 5
A flute is taken outside too. Does its pitch rise or fall, and by what percentage? Assume the air inside cools to −10 °C.
ans: It falls by about 5%
sol:
The flute's length is nearly fixed, so $f=v/2L$ with $v\propto\sqrt T$ (kelvin). $\sqrt{263/293}=0.947$, a fall of 5.3%.

The string goes sharp and the flute goes flat, so an orchestra outdoors in winter has real trouble.
marks: wavelength fixed by length (1), speed depends on √T in kelvin (2), value and direction (2)
check: (1-sqrt(263/293))*100 ~ 5.26
?end

=== L12
title: Weighing a planet you can't see
topics: m5 t4 w1
time: 30
intro: What a dip in starlight and a tiny colour shift can tell you.
---
A star like the Sun has mass $2.0\times10^{30}$ kg, radius $7.0\times10^8$ m and surface temperature 5800 K. Every 4.00 days its light dims by 1.0% for a few hours. Its spectral lines also shift back and forth with the same period, by an amount that corresponds to a speed of 130 m/s.

?part 4
Find the radius of the planet that causes the dimming.
ans: 7.0 × 10⁷ m
sol:
The planet blocks a fraction $(R_p/R_\star)^2=0.010$ of the disc, so $R_p=0.10R_\star=7.0\times10^7$ m, about the size of Jupiter.
marks: area ratio (2), value (2)
check: 7e8*sqrt(0.01) ~ 7e7
?end
?part 4
Find the radius of the planet's orbit and its orbital speed, assuming a circle.
ans: 7.4 × 10⁹ m; 1.34 × 10⁵ m/s
sol:
$a=\left(\dfrac{GMT^2}{4\pi^2}\right)^{1/3}$ with $T=3.456\times10^5$ s gives $7.4\times10^9$ m, only about 10 times the star's radius. $v=2\pi a/T=1.34\times10^5$ m/s.
marks: Kepler's law (2), radius (1), speed (1)
check: (6.67e-11*2e30*(4*86400)**2/(4*pi**2))**(1/3) ~ 7.39e9
check: 2*pi*7.39e9/(4*86400) ~ 1.343e5
?end
?part 5
Use the star's motion to find the planet's mass, then its average density. What kind of planet is it?
ans: 1.9 × 10²⁷ kg; 1300 kg/m³; a gas giant
sol:
Star and planet circle their common centre of mass, so their momenta are equal and opposite: $m_pv_p=M_\star v_\star$.

$m_p=\dfrac{2.0\times10^{30}(130)}{1.34\times10^5}=1.9\times10^{27}$ kg. The density is $\dfrac{1.9\times10^{27}}{\tfrac43\pi(7.0\times10^7)^3}=1300$ kg/m³, far below rock (5000). It's a gas giant like Jupiter.
marks: momentum balance (2), mass (1), density (1), conclusion (1)
check: 2e30*130/1.3436e5 ~ 1.935e27
check: 1.935e27/(4/3*pi*(7e7)**3) ~ 1347
?end
?part 4
Estimate the planet's temperature, treating it as a fast-spinning black sphere.
ans: about 1260 K
sol:
$T=T_\star\sqrt{\dfrac{R_\star}{2a}}=5800\sqrt{\dfrac{7.0\times10^8}{1.48\times10^{10}}}=1260$ K, hot enough to melt many rocks.
marks: balance of absorbed and emitted power (2), formula or substitution (1), value (1)
check: 5800*sqrt(7e8/(2*7.39e9)) ~ 1262
?end
?part 3
By how much does a 550 nm spectral line shift? Why does the dimming have to be seen before you can trust the planet's mass?
ans: 2.4 × 10⁻⁴ nm
sol:
$\Delta\lambda=550\cdot\dfrac{130}{3.0\times10^8}=2.4\times10^{-4}$ nm.

The Doppler shift only shows the motion **along** our line of sight. If the orbit were tilted, the true speed and the mass would be larger. Seeing the planet cross the star proves that the orbit is edge-on.
marks: shift (1), line-of-sight point (1), edge-on (1)
check: 550*130/3e8*1e4 ~ 2.38
?end
