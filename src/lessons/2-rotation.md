=== r1
title: Torque and balance
goal: Solve statics problems by choosing the right point to take torques about.
read: 10
---
### Torque

A force's turning effect about a point is

$$\tau=rF\sin\theta=F\times(\text{perpendicular distance from the point to the force's line of action})$$

That perpendicular distance is the **lever arm**. It's usually quicker to find the lever arm than to use the sine.

For an object at rest, both of these hold:

$$\sum\vec F=0\qquad\text{and}\qquad\sum\tau=0\ \text{ about }\textbf{any}\text{ point}$$

You choose the point, so choose the one where the most unknown forces act. They have zero lever arm there and drop out.

### Where weight acts

For torque, all of an object's weight acts at its centre of mass. For two pieces, $x_{cm}=\dfrac{m_1x_1+m_2x_2}{m_1+m_2}$. A missing piece counts as negative mass.

### Three-force rule

If exactly three non-parallel forces act on a body in equilibrium, their lines of action meet at one point. With that you can often find the direction of a hinge force by drawing.

!fig ladder | A ladder against a smooth wall. Taking torques about the foot removes both floor forces.

:::ex Ladder on a rough floor, smooth wall
A uniform ladder leans at angle $\theta$ to the floor. Find the smallest angle at which it doesn't slip.

Torques about the foot: $N_wL\sin\theta=mg\dfrac L2\cos\theta$, so $N_w=\dfrac{mg}{2\tan\theta}$.

Forces: floor friction $f=N_w$ and floor normal $N=mg$. Needing $f\le\mu N$ gives

$$\tan\theta\ge\frac1{2\mu}$$

Neither the length nor the mass matters.
:::

### Tipping or sliding?

A box about to tip has its normal force at the bottom edge. Find the force needed for each failure and see which is smaller. On a ramp, a uniform box of width $b$ and height $h$ slides when $\tan\theta=\mu$ and tips when $\tan\theta=b/h$.

:::trap
The normal force isn't always through the middle of the base. It moves toward the edge that is about to become the pivot.
:::

?mc d1 B
A uniform 20 kg plank, 4.0 m long, rests on supports at its left end and 1.0 m from its right end. A 30 kg person walks toward the right end. How far beyond the right support can they go before the plank tips?
a) 0.50 m
b) 0.67 m
c) 1.0 m
d) They can reach the end safely.
sol:
Take torques about the right support. The plank's centre is 1.0 m to its left. At tipping, $20(1.0)=30x$, so $x=0.67$ m.
check: 20/30 ~ 0.667
?end

?mc d2 A
A uniform box 0.60 m wide and 1.5 m tall stands on a ramp that is slowly tilted. The coefficient of static friction is 0.50. The box
a) tips before it slides
b) slides before it tips
c) does both at the same angle
d) does neither below 45°
sol:
It slides at $\tan\theta=0.50$ and tips at $\tan\theta=0.60/1.5=0.40$. The smaller one happens first.
check: 0.6/1.5 ~ 0.4
?end

?mc d2 D
A wheel of radius 0.50 m and weight $W$ rests against a step 0.10 m high. What horizontal force at the axle just starts to lift it over the step?
a) $0.20W$
b) $0.33W$
c) $0.60W$
d) $0.75W$
sol:
Take torques about the step's corner. The axle is $0.50-0.10=0.40$ m above the corner and $\sqrt{0.50^2-0.40^2}=0.30$ m to the side. $F(0.40)=W(0.30)$, so $F=0.75W$. At this moment the floor's normal force is zero.
check: sqrt(0.5**2-0.4**2)/0.4 ~ 0.75
?end

?mc d1 C
A picture hangs at rest from a single nail, with one string attached to each top corner. Which statement must be true?
a) The tension in each string is half the weight.
b) The strings must be at 45°.
c) The lines of the two tensions and the weight pass through one point.
d) The tension is independent of the string angle.
sol:
Three non-parallel forces in equilibrium must be concurrent. With strings at angle $\theta$ to the horizontal each tension is $W/(2\sin\theta)$, which is more than half the weight.
?end

?mc d3 B
Two identical uniform bricks of length $L$ are stacked at the edge of a table. How far past the table's edge can the far end of the top brick reach?
a) $L/2$
b) $3L/4$
c) $L$
d) $2L/3$
sol:
The top brick can overhang the lower one by $L/2$. The pair's centre of mass must sit over the table's edge. It's $L/4$ from the end of the lower brick, so the lower brick overhangs by $L/4$. Total: $3L/4$. A third brick would add $L/6$, and so on, without limit.
?end

?fr d2
A 5.0 m, 12 kg uniform ladder leans at 60° to the floor against a smooth wall. The floor has $\mu_s=0.40$. How far up the ladder can a 70 kg person climb?
ans: 3.6 m along the ladder
hint: The floor's friction limit fixes the wall force. Then take torques about the foot.
sol:
$N=82g=804$ N, so friction is at most 322 N, and that equals the wall force.

About the foot: $322(5.0\sin60^\circ)=\left[12(2.5)+70x\right]g\cos60^\circ$. The left side is 1393 N·m, so $30+70x=284$ and $x=3.6$ m.
check: (0.4*82*9.81*5*sin(radians(60))/(9.81*0.5)-30)/70 ~ 3.63
?end

?fr d2
A uniform 3.0 m, 20 kg horizontal beam is hinged to a wall. A cable runs from its free end up to the wall at 30° above the beam, and a 40 kg load hangs from the free end. Find the cable tension and the hinge force components.
ans: T = 981 N; hinge 850 N outward, 98 N up
hint: Torques about the hinge give the tension directly.
sol:
About the hinge: $T\sin30^\circ(3.0)=20g(1.5)+40g(3.0)$, so $T=100g=981$ N.

Horizontal: the hinge pushes the beam away from the wall with $T\cos30^\circ=850$ N. Vertical: $60g-T\sin30^\circ=589-491=98$ N up.
check: (20*1.5+40*3)*9.81/(3*0.5) ~ 981
check: 981*cos(radians(30)) ~ 850
check: 60*9.81-981/2 ~ 98.1
?end

?fr d2
A uniform crate 0.80 m wide and 1.6 m tall stands on a floor with $\mu=0.30$. You push horizontally at height $y$, hard enough to make it slide slowly. What is the greatest $y$ that doesn't tip it?
ans: 1.33 m
hint: At the tipping point the normal force acts at the front bottom edge.
sol:
Sliding steadily needs $F=\mu mg$. About the front bottom edge, tipping begins when $Fy=mg\,b/2$. So $y_{\max}=\dfrac{b}{2\mu}=\dfrac{0.80}{0.60}=1.33$ m. The crate's height and mass don't matter.
check: 0.8/0.6 ~ 1.333
?end

=== r2
title: Moment of inertia and spinning up
goal: Treat rotation as Newton's second law with new letters, and include massive pulleys without fuss.
read: 12
---
### The dictionary

| Straight line | Rotation |
|---|---|
| $x,\ v,\ a$ | $\theta,\ \omega,\ \alpha$ |
| $m$ | $I=\sum mr^2$ |
| $F=ma$ | $\tau=I\alpha$ |
| $\tfrac12mv^2$ | $\tfrac12I\omega^2$ |
| $P=Fv$ | $P=\tau\omega$ |
| $p=mv$ | $L=I\omega$ |

A point at radius $r$ has $v=\omega r$ and tangential acceleration $a_t=\alpha r$. Every constant-acceleration formula carries over.

### Moments of inertia to memorise

| Body | $I$ |
|---|---|
| Hoop or thin pipe, about its axis | $MR^2$ |
| Disc or solid cylinder, about its axis | $\tfrac12MR^2$ |
| Solid sphere, through its centre | $\tfrac25MR^2$ |
| Thin spherical shell | $\tfrac23MR^2$ |
| Rod, about its centre | $\tfrac1{12}ML^2$ |
| Rod, about one end | $\tfrac13ML^2$ |

**Parallel axis theorem:** $I=I_{cm}+Md^2$. It must start from the centre of mass. **Perpendicular axis** (flat objects only): $I_z=I_x+I_y$.

### Massive pulleys

If a string doesn't slip on a pulley, the tensions on its two sides **differ**. Writing $\tau=I\alpha$ for the pulley and adding the equations gives a shortcut: the pulley behaves like an extra mass $I/R^2$ moving with the string.

!fig atwood | An Atwood machine with a heavy pulley. The tensions on the two sides are different.

:::ex Atwood machine with a real pulley
$$a=\frac{(m_1-m_2)g}{m_1+m_2+I/R^2}$$

For a uniform disc, $I/R^2=\tfrac12M$. You get the result in one line by thinking "net driving force over everything that has to speed up".
:::

:::ex A falling rod
A uniform rod of length $L$ is hinged at one end and released from horizontal. Its starting angular acceleration is

$$\alpha=\frac{Mg(L/2)}{\tfrac13ML^2}=\frac{3g}{2L}$$

so the free end accelerates at $\alpha L=\tfrac32g$, **faster than free fall**. The hinge must still push up: the centre falls at $\tfrac34g$, so the hinge force is $\tfrac14Mg$.
:::

### Energy for rotating bodies

A body turning about a fixed axis has only $\tfrac12I\omega^2$, with $I$ about that axis. The gravitational energy depends only on the height of the centre of mass.

:::trap
Don't count the energy twice. Use $\tfrac12I_{\text{axis}}\omega^2$, or $\tfrac12Mv_{cm}^2+\tfrac12I_{cm}\omega^2$, but never mix them.
:::

### Also worth knowing

- **Work done by a torque** is $W=\tau\,\Delta\theta$ with the angle in radians, so a brake that exerts a steady torque stops a wheel after $\Delta\theta=\dfrac{I\omega^2}{2\tau}$.

?mc d1 C
The moment of inertia of a uniform rod about one end is how many times its value about the centre?
a) 2
b) 3
c) 4
d) 6
sol:
$\tfrac13\div\tfrac1{12}=4$. The parallel axis theorem agrees: $\tfrac1{12}+\tfrac14=\tfrac13$.
?end

?mc d3 A
A uniform rod of weight $W$ hangs horizontally from two vertical strings, one at each end. One string is cut. Immediately afterward, the tension in the other string is
a) $W/4$
b) $W/2$
c) $W$
d) 0
sol:
Just after the cut the rod rotates about the remaining string's end: $\alpha=3g/2L$. The centre accelerates down at $\alpha L/2=\tfrac34g$. So $W-T=\tfrac34W$ and $T=W/4$. The tension drops at once, because the cut changes the motion at once.
?end

?mc d2 B
A disc-shaped flywheel has mass 20 kg and radius 0.30 m. It spins at 3000 rpm, and a constant brake torque stops it in 50 revolutions. The torque is closest to
a) 14 N·m
b) 141 N·m
c) 283 N·m
d) 888 N·m
sol:
$I=\tfrac12(20)(0.30)^2=0.90$ kg·m² and $\omega=314$ rad/s. Work equals energy: $\tau(2\pi\cdot50)=\tfrac12(0.90)(314)^2$, so $\tau=141$ N·m.
check: 0.5*0.9*(100*pi)**2/(100*pi) ~ 141.4
?end

?mc d1 D
A hoop, a disc, a thin spherical shell and a solid sphere have the same mass and radius. The same torque about its central axis is applied to each. Which gets the greatest angular acceleration?
a) Hoop
b) Disc
c) Spherical shell
d) Solid sphere
sol:
The smallest $I$ wins. The solid sphere's $\tfrac25$ is the smallest of $1,\tfrac12,\tfrac23,\tfrac25$.
?end

?mc d2 C
A bucket of mass $m$ hangs from a rope wound around a uniform solid cylinder of mass $2m$ on a frictionless axle. When released, the bucket's acceleration is
a) $g$
b) $2g/3$
c) $g/2$
d) $g/3$
sol:
The cylinder acts like an extra mass of $\tfrac12(2m)=m$. So $a=mg/(m+m)=g/2$.
?end

?fr d2
A uniform 2.0 m rod stands vertically on a frictionless hinge at its bottom end and is nudged. Find its angular speed and the speed of its tip when it is 60° from vertical.
ans: 2.71 rad/s, 5.4 m/s
hint: Energy: the centre of mass drops by $\tfrac L2(1-\cos\theta)$.
sol:
$$\tfrac12\cdot\tfrac13ML^2\omega^2=Mg\tfrac L2(1-\cos60^\circ)\ \Rightarrow\ \omega=\sqrt{\frac{3g(1-\cos60^\circ)}{L}}=2.71\text{ rad/s}$$

The tip moves at $\omega L=5.4$ m/s.
check: sqrt(3*9.81*0.5/2) ~ 2.71
check: 2*sqrt(3*9.81*0.5/2) ~ 5.42
?end

?fr d3
A metre stick swings as a pendulum about a small hole a distance $d$ from its centre. What $d$ gives the shortest period, and what is that period?
ans: d = 0.289 m, T = 1.53 s
hint: $T=2\pi\sqrt{I/Mgd}$ with $I=\tfrac1{12}ML^2+Md^2$. Minimise $I/d$.
sol:
$$T=2\pi\sqrt{\frac{L^2/12+d^2}{gd}}$$

The quantity $\dfrac{L^2}{12d}+d$ is smallest when the two terms are equal (AM-GM), so $d=L/\sqrt{12}=0.289$ m. Then $T=2\pi\sqrt{2d/g}=1.53$ s.
check: 1/sqrt(12) ~ 0.2887
check: 2*pi*sqrt(2/sqrt(12)/9.81) ~ 1.525
?end

?fr d2
Masses of 3.0 kg and 2.0 kg hang over a pulley that is a uniform 2.0 kg disc. Find the acceleration and both tensions.
ans: 1.64 m/s²; 24.5 N and 22.9 N
hint: The pulley counts as an extra 1.0 kg.
sol:
$a=\dfrac{(3.0-2.0)(9.81)}{3.0+2.0+1.0}=1.64$ m/s².

Heavy side: $3.0(g-a)=24.5$ N. Light side: $2.0(g+a)=22.9$ N. Check with the pulley: the difference is 1.64 N, which equals $\tfrac12Ma=1.0(1.64)$.
check: 9.81/6 ~ 1.635
check: 3*(9.81-9.81/6) ~ 24.5
check: 2*(9.81+9.81/6) ~ 22.9
?end

?mc d1 D
A motor supplies 500 W to a flywheel with moment of inertia 2.0 kg·m². Starting from rest, it reaches 100 rad/s after
a) 0.40 s
b) 2.0 s
c) 10 s
d) 20 s
sol:
$\tfrac12I\omega^2=10$ kJ, and $10\,000/500=20$ s.
check: 0.5*2*1e4/500 ~ 20
?end

=== r3
title: Rolling
goal: Handle rolling down slopes, skidding that turns into rolling, and the direction of friction.
read: 12
---
### Rolling without slipping

The contact point is momentarily **at rest**. That gives $v=\omega R$ and $a=\alpha R$ for the centre. The top of the wheel moves at $2v$.

!fig rolling | Velocities on a rolling wheel: zero at the contact point, v at the centre, 2v at the top.

Since the contact point doesn't move, the friction there is static and does **no work**. Energy is conserved even though friction is present.

### Energy split

Write $I=\beta MR^2$ ($\beta=1$ hoop, $\tfrac12$ disc, $\tfrac25$ solid sphere, $\tfrac23$ shell). Then

$$K=\tfrac12Mv^2(1+\beta)$$

From height $h$, $v=\sqrt{\dfrac{2gh}{1+\beta}}$. The mass and radius cancel, so in a race down a ramp only the **shape** matters.

### Down a slope

$$a=\frac{g\sin\theta}{1+\beta},\qquad f=\frac{\beta}{1+\beta}Mg\sin\theta,\qquad\mu_s\ge\frac{\beta}{1+\beta}\tan\theta$$

If $\mu_s$ is too small the object slips. Then use $f=\mu_kN$ and treat the translation and rotation separately.

### Which way does friction point?

Ask which way the contact point would slide if the surface were ice, then point friction the other way. For a wheel rolling freely down a hill, friction points uphill. For the driven wheel of an accelerating car, friction points forward.

### Skidding that becomes rolling

A ball is launched sliding at $v_0$ without spin. Kinetic friction slows the centre and spins the ball up until $v=\omega R$. Friction is the only horizontal force and acts along the floor, so it has **no torque about any point on the floor**. Angular momentum about a floor point is conserved:

$$Mv_0R=MvR+I\omega\quad\Rightarrow\quad v=\frac{v_0}{1+\beta}$$

A solid sphere ends up at $\tfrac57v_0$, whatever the friction is.

:::ex How long does it skid?
A bowling ball is released at 7.0 m/s with $\mu_k=0.10$. Its final speed is $\tfrac57(7.0)=5.0$ m/s. The deceleration is $\mu_kg=0.98$ m/s², so it skids for $2.0/0.98=2.0$ s and covers $6.0\times2.04=12$ m.
:::

### A pulled spool

Take torques about the **contact point**, where friction and the normal force have no lever arm. If the line of the pull passes above the contact point, the spool rolls toward the pull. If the line passes exactly through the contact point, the spool can't roll at all. Pull more steeply than that and it rolls away from you.

### Also worth knowing

- **Rolling resistance:** real wheels and surfaces deform, which gives a small force $F=CN$ against the motion. A coasting bike on level ground slows at about $Cg$, with $C\approx0.005$ for a bicycle tire.

?mc d1 B
What fraction of a rolling solid sphere's kinetic energy is rotational?
a) 2/5
b) 2/7
c) 1/2
d) 5/7
sol:
$\dfrac{\beta}{1+\beta}=\dfrac{2/5}{7/5}=\dfrac27$.
?end

?mc d2 A
A solid cylinder rolls without slipping down a ramp from height $h$, then goes up a **frictionless** ramp. The height it reaches is
a) $2h/3$
b) $h$
c) $h/2$
d) $h/3$
sol:
On the frictionless ramp nothing can change the spin, so the rotational energy (one third of the total) never turns back into height. It rises to $\tfrac23h$.
?end

?mc d3 C
A spool rests on a rough table. Thread comes off the **bottom** of its inner axle and is pulled gently and horizontally to the right. The spool
a) rolls left, winding thread out
b) stays still
c) rolls right, winding the thread up
d) spins in place
sol:
Take torques about the contact point. The thread pulls right along a line above the contact point, which turns the spool clockwise, so it rolls right. Because the axle is smaller than the rim, the spool moves faster than the thread and winds it up.
?end

?mc d1 D
A car drives at 25 m/s without its tires slipping. Relative to the road, the top of a tire moves at
a) 0
b) 25 m/s
c) 35 m/s
d) 50 m/s
sol:
The centre moves at $v$ and the top moves at $\omega R=v$ relative to the centre, in the same direction, so $2v$.
check: 2*25 ~ 50
?end

?mc d2 B
Three identical-looking cans roll down a ramp: one filled with frozen juice, one empty, and one filled with liquid juice that has almost no viscosity. Which arrives first?
a) Frozen
b) Liquid
c) Empty
d) All arrive together.
sol:
The liquid slides down without rotating, so almost no energy goes into spin. The frozen can behaves like a solid cylinder ($\beta=\tfrac12$) and the empty can like a hoop ($\beta\approx1$). Order: liquid, frozen, empty.
?end

?fr d3
A solid ball is thrown along the floor at 4.0 m/s with **backspin** such that $\omega_0R=8.0$ m/s. Find its final velocity. How much backspin would make it come back?
ans: 0.57 m/s forward; it returns if ω₀R > 2.5 v₀
hint: Conserve angular momentum about a point on the floor. The backspin has the opposite sign.
sol:
$$Mv_0R-\tfrac25MR^2\omega_0=\tfrac75MvR\ \Rightarrow\ v=\frac{5v_0-2\omega_0R}{7}=\frac{20-16}{7}=0.57\text{ m/s}$$

It comes back if $2\omega_0R>5v_0$, so for $\omega_0R>10$ m/s here.
check: (5*4-2*8)/7 ~ 0.571
?end

?fr d2
A solid cylinder of radius 0.10 m is released on a 35° slope with $\mu_s=\mu_k=0.20$. Does it roll without slipping? Find its linear and angular accelerations.
ans: It slips; a = 4.0 m/s², α = 32 rad/s²
hint: First compare $\mu$ with $\tfrac13\tan\theta$.
sol:
Rolling needs $\mu\ge\tfrac13\tan35^\circ=0.233$. The slope has 0.20, so the cylinder slips.

$a=g(\sin\theta-\mu\cos\theta)=9.81(0.574-0.164)=4.0$ m/s².

$\alpha=\dfrac{\mu Mg\cos\theta\,R}{\tfrac12MR^2}=\dfrac{2\mu g\cos\theta}{R}=32$ rad/s².

Check: $\alpha R=3.2<4.0$, so the contact point slides downhill, as assumed.
check: tan(radians(35))/3 ~ 0.2334
check: 9.81*(sin(radians(35))-0.2*cos(radians(35))) ~ 4.02
check: 2*0.2*9.81*cos(radians(35))/0.1 ~ 32.1
?end

?fr d2
A tiny solid ball rolls without slipping into a vertical loop of radius $R$. From what height above the bottom must it start to stay on the track?
ans: 2.7 R
hint: At the top $v^2=gR$, and the kinetic energy there is $\tfrac7{10}Mv^2$.
sol:
$g(h-2R)=\tfrac7{10}v^2=\tfrac7{10}gR$, so $h=2.7R$. A frictionless block needs only $2.5R$, since it wastes no energy on spin.
check: 2+0.7 ~ 2.7
?end

=== r4
title: Angular momentum
goal: Spot when angular momentum is conserved and pick the point that makes the problem easy.
read: 12
---
### Two ways to compute it

- A spinning body: $L=I\omega$.
- A particle moving past a point: $L=mvd$, where $d$ is the perpendicular distance from the point to the particle's line of motion. Something moving in a straight line still has angular momentum about a point off that line.

Torque changes it: $\tau=\dfrac{dL}{dt}$.

### Choosing the point

Angular momentum about a point is conserved if the external forces have no torque about **that point**. In a collision with a hinged object the hinge pushes hard, so linear momentum is **not** conserved. The hinge force has no torque about the hinge, though, so take angular momentum about the hinge.

For a central force such as gravity from the Sun, $L$ about the centre is constant. At any point where the velocity is perpendicular to the radius, $vr$ has the same value.

!fig rodhit | Clay strikes a hinged rod. Use angular momentum about the hinge for the collision and energy for the swing.

### Energy when the shape changes

$K=\dfrac{L^2}{2I}$. If you pull your arms in, $L$ stays fixed and $I$ falls, so the kinetic energy **rises**. The extra comes from the work your muscles do pulling inward.

:::ex Clay hits a hinged rod
A lump of clay $m$ moving horizontally at $v$ sticks to the bottom of a hanging rod ($M$, $L$, hinged at the top).

Collision, about the hinge: $mvL=\left(\tfrac13ML^2+mL^2\right)\omega$.

Swing, by energy: $\tfrac12I\omega^2=\left(\tfrac12M+m\right)gL(1-\cos\theta)$.

Energy is lost in the collision, so you can't jump straight to the final height.
:::

### Gyroscopes

A spinning wheel with its axle supported at one end doesn't fall. Gravity's torque is horizontal and turns the **direction** of $\vec L$, so the axle swings around horizontally at $\Omega=\dfrac{mgr}{I\omega}$. Spinning faster makes it precess more slowly.

### In mid-air

With nothing to push on, total angular momentum stays fixed. If a motorcyclist in the air brakes the wheels, their forward spin has to go somewhere, so the bike's nose rotates **down**. Opening the throttle lifts it.

:::trap
Two discs brought together until they spin at the same rate conserve angular momentum but lose energy. It's the rotational version of a sticking collision.
:::

### Also worth knowing

- **A puck on a string, two ways.** If the string is pulled in through a hole at the centre, the force points at the hole: angular momentum is conserved and the puck speeds up. If the string winds around a fixed post, the string is always at right angles to the velocity: the **speed** stays the same and the angular momentum changes.

?mc d1 C
A skater pulls in her arms and reduces her moment of inertia to one third. Friction is negligible. Her kinetic energy
a) stays the same
b) falls to one third
c) triples
d) rises ninefold
sol:
$K=L^2/2I$ with $L$ fixed. The angular speed triples, and $\tfrac12I\omega^2$ changes by $\tfrac13(9)=3$.
?end

?mc d1 B
A planet's distance from its star varies between 0.60 AU and 1.40 AU. The ratio of its greatest speed to its least speed is
a) 1.53
b) 2.33
c) 3.57
d) 5.44
sol:
$v_pr_p=v_ar_a$, so the ratio is $1.40/0.60=2.33$.
check: 1.4/0.6 ~ 2.333
?end

?mc d2 D
A disc spins freely at $\omega$. An identical disc, not spinning, is dropped onto it and they end up turning together. The fraction of the kinetic energy lost is
a) 0
b) 1/4
c) 1/3
d) 1/2
sol:
$I$ doubles and $L$ is fixed, so $K=L^2/2I$ halves.
?end

?mc d2 A
A bullet hits and sticks in the edge of a door that can swing on frictionless hinges. For the bullet and door during the impact, which quantity is conserved?
a) Angular momentum about the hinge only
b) Linear momentum only
c) Both angular momentum about the hinge and linear momentum
d) Kinetic energy
sol:
The hinge exerts a large force during the impact, so linear momentum changes. That force acts at the hinge and has no torque about it.
?end

?mc d2 C
A motocross rider in mid-air wants to raise the front of the bike. The rider should
a) brake the rear wheel
b) lean forward
c) open the throttle to spin the rear wheel faster
d) do nothing, since nothing can change the bike's attitude in the air
sol:
Spinning the wheel faster forward adds forward angular momentum to the wheel. The rest of the bike must gain the opposite, which rotates the nose up.
?end

?fr d2
A 0.20 kg lump of clay moving horizontally at 10 m/s sticks to the bottom of a 1.2 kg, 1.0 m rod hanging from a frictionless hinge. Find the angular speed just after the impact and the largest angle the rod swings to.
ans: 3.3 rad/s, 55°
hint: Use two stages: angular momentum about the hinge, then energy.
sol:
$I=\tfrac13(1.2)(1.0)^2+0.20(1.0)^2=0.60$ kg·m². Then $\omega=\dfrac{0.20(10)(1.0)}{0.60}=3.33$ rad/s.

Energy: $\tfrac12(0.60)(3.33)^2=3.33$ J. Height term: $(0.60+0.20)(9.81)(1.0)(1-\cos\theta)=7.85(1-\cos\theta)$. So $\cos\theta=0.575$ and $\theta=55^\circ$.
check: 2/0.6 ~ 3.33
check: degrees(acos(1-0.5*0.6*(2/0.6)**2/(0.8*9.81))) ~ 54.9
?end

?fr d2
A playground merry-go-round is a 120 kg disc of radius 2.0 m turning freely at 1.5 rad/s with a 30 kg child at the rim. The child walks in to 0.50 m from the centre. Find the new angular speed and the change in kinetic energy. Where does that energy come from?
ans: 2.18 rad/s; +184 J, from the child's muscles
hint: Add the disc's and the child's moments of inertia before and after.
sol:
Disc: $\tfrac12(120)(2.0)^2=240$. Child: $30(2.0)^2=120$, then $30(0.50)^2=7.5$.

$\omega'=\dfrac{360(1.5)}{247.5}=2.18$ rad/s.

$\Delta K=\tfrac12(247.5)(2.18)^2-\tfrac12(360)(1.5)^2=589-405=184$ J. The child has to push inward against the tendency to slide outward, and that push does the work.
check: 360*1.5/247.5 ~ 2.18
check: 0.5*247.5*(360*1.5/247.5)**2-0.5*360*2.25 ~ 184
?end

?fr d3
A rod of length $L$ hangs from a hinge at its top. A ball strikes it horizontally a distance $x$ below the hinge. For what $x$ does the hinge feel no horizontal impulse? (This is the "sweet spot" of a bat.)
ans: x = 2L/3
hint: Write the impulse equations for the rotation about the hinge and for the motion of the centre of mass.
sol:
Let the ball deliver impulse $J$ and the hinge $J_h$.

Rotation about the hinge: $Jx=\tfrac13ML^2\omega$. Centre of mass: $J+J_h=M\omega\tfrac L2$.

Setting $J_h=0$: $x=\dfrac{\tfrac13ML^2\omega}{\tfrac12ML\omega}=\tfrac23L$. Hit above this point and the hinge pushes one way; hit below it and it pushes the other way, which is what stings your hands.
check: (1/3)/(1/2) ~ 0.6667
?end

?mc d2 A
A puck slides on ice, tied by a string to a fixed vertical post. The string winds around the post, so the puck gets closer. Its speed
a) stays the same
b) increases, because angular momentum is conserved
c) decreases
d) doubles each time the string halves
sol:
The string is always at right angles to the velocity, so it does no work. Angular momentum about the post is **not** conserved, because the string pulls on the edge of the post, not toward its centre.
?end

?mc d2 C
A puck circles on ice on a string that passes through a small hole at the centre. The string is slowly pulled until the radius is halved. The puck's speed
a) stays the same
b) halves
c) doubles
d) becomes four times as large
sol:
The force points at the hole, so $mvr$ is constant. The hand pulling the string does the work.
?end

