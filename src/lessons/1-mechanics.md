=== m1
title: Kinematics and relative motion
goal: Pick the frame that makes the problem short, and handle projectiles on slopes without drowning in algebra.
read: 12
---
You already know the constant-acceleration formulas. Contest questions test whether you can avoid using them.

### Change frames first

In free fall every object has the same acceleration, so in the frame of one falling object all the others move in **straight lines at constant velocity**. The separation of two projectiles launched together is

$$\vec r_{\text{rel}}(t)=\vec r_0+(\vec v_1-\vec v_2)\,t$$

Gravity has vanished. Use this for "do they collide?" and "how far apart?" questions.

For closest approach of two constant-velocity objects, sit on one of them. The other travels along a straight line, and the minimum distance is the perpendicular distance from you to that line:

$$d_{\min}=\frac{|\vec r_0\times\vec v_{\text{rel}}|}{|\vec v_{\text{rel}}|}$$

### Rates along a line

If the distance between two points changes, only the velocity components **along the line joining them** matter. A rope that doesn't stretch means the two ends have equal velocity components along the rope. That single fact solves most "boat pulled to the dock" and "sliding ladder" questions.

### Projectiles beyond the textbook

The trajectory, with $1/\cos^2\theta$ written as $1+\tan^2\theta$, is

$$y=x\tan\theta-\frac{g x^2}{2v^2}\left(1+\tan^2\theta\right)$$

For a target at $(x,y)$ this is a **quadratic in $\tan\theta$**. Two roots are the high and low shots. One root (zero discriminant) means you are using the minimum speed. Setting the discriminant to zero gives

$$v_{\min}^2=g\left(y+\sqrt{x^2+y^2}\right)$$

and the launch direction at minimum speed bisects the angle between the target direction and the vertical.

!fig slope | Launching up a slope of angle α. The best direction bisects the angle between the slope and the vertical.

:::ex Longest shot up a slope
A ball is launched at speed $v$ from the bottom of a slope of angle $\alpha$. What is the greatest distance $R$ up the slope?

The landing point is $x=R\cos\alpha$, $y=R\sin\alpha$. At the greatest range, $v$ is the minimum speed that reaches that point, so

$$v^2=g(R\sin\alpha+R)\quad\Rightarrow\quad R_{\max}=\frac{v^2}{g(1+\sin\alpha)}$$

Check the limits. With $\alpha=0$ you get $v^2/g$, the flat-ground maximum. With $\alpha=90^\circ$ you get $v^2/2g$, the height of a vertical throw. For a slope going down, change the sign of $\sin\alpha$.
:::

### Two more tools

- **Shortest time from rest to rest:** accelerate as hard as possible, then brake as hard as possible. With $a$ and $b$ the two limits, $d=\tfrac12 v_{\max}^2\left(\tfrac1a+\tfrac1b\right)$.
- **Circular speed at latitude $\lambda$:** the radius of the circle is $R\cos\lambda$, so $v=\omega R\cos\lambda$.

:::trap
Average speed is total distance over total time. If you drive equal **distances** at two speeds, the average is $2v_1v_2/(v_1+v_2)$. If you drive for equal **times**, it's the ordinary mean.
:::

### Also worth knowing

- **Halfway along in distance** under constant acceleration, the speed is $\sqrt{(u^2+w^2)/2}$, which is more than the average of the two speeds.
- Something dropped from a moving vehicle keeps the vehicle's velocity. People in different frames disagree about its path but agree on when it lands.
- Two trains passing in opposite directions take (sum of lengths) ÷ (sum of speeds).

?mc d1 C
Two balls leave the same point at the same moment. One is thrown horizontally at 12 m/s and the other straight up at 5.0 m/s. Both are still in the air 2.0 s later. How far apart are they then? Ignore air resistance.
a) 14 m
b) 19.6 m
c) 26 m
d) 34 m
e) It depends on the launch height.
sol:
Use the frame of one ball. Gravity cancels, and the relative velocity is constant with magnitude $\sqrt{12^2+5^2}=13$ m/s. After 2.0 s the separation is 26 m.
check: 2*hypot(12,5) ~ 26
?end

?mc d1 B
A driver covers the first half of a trip's distance at 30 km/h and the second half at 60 km/h. The average speed for the trip is
a) 35 km/h
b) 40 km/h
c) 45 km/h
d) 50 km/h
sol:
Equal distances, so $\bar v=\dfrac{2(30)(60)}{30+60}=40$ km/h. More time is spent at the lower speed, so the answer has to be below 45.
check: 2*30*60/90 ~ 40
?end

?mc d2 D
A boat is pulled toward a dock by a rope that runs over a pulley above the water. The rope is reeled in at constant speed $u$. When the rope makes angle $\theta$ with the horizontal, the boat's speed is
a) $u\cos\theta$
b) $u$
c) $u\sin\theta$
d) $u/\cos\theta$
e) $u/\sin\theta$
sol:
The component of the boat's velocity along the rope must equal $u$: $v\cos\theta=u$, so $v=u/\cos\theta$. The boat moves **faster** than the rope and speeds up as it gets close. The common error is to project $u$ onto the horizontal. The rope's end moves horizontally, not along the rope, so the projection goes the other way.
?end

?mc d2 A
A train must travel 1.20 km from rest to rest. It can accelerate at up to 1.5 m/s² and brake at up to 1.0 m/s². With no speed limit, the shortest time is closest to
a) 63 s
b) 49 s
c) 80 s
d) 98 s
sol:
$d=\tfrac12v^2\left(\tfrac1{1.5}+\tfrac1{1.0}\right)$ gives $v=\sqrt{2400/1.667}=37.9$ m/s. The time is $v\left(\tfrac1{1.5}+\tfrac1{1.0}\right)=63$ s.
check: sqrt(2*1200/(1/1.5+1))*(1/1.5+1) ~ 63.2
?end

?mc d1 C
The Earth's radius is 6370 km. Because of the Earth's rotation, a person standing at latitude 49° moves relative to the Earth's centre at about
a) 465 m/s
b) 350 m/s
c) 305 m/s
d) 228 m/s
sol:
The person's circle has radius $R\cos49^\circ$. $v=\dfrac{2\pi(6.37\times10^6)\cos49^\circ}{86\,400}\approx 304$ m/s.
check: 2*pi*6.37e6*cos(radians(49))/86400 ~ 304
?end

?fr d2
A ball is thrown at 20 m/s from the bottom of a 30° slope. What is the greatest distance up the slope it can land, and at what angle above the horizontal should it be thrown?
ans: 27.2 m along the slope, thrown at 60° above horizontal
hint: The maximum range point is reached with zero discriminant. The best direction bisects the slope and the vertical.
sol:
$R_{\max}=\dfrac{v^2}{g(1+\sin\alpha)}=\dfrac{400}{9.81(1.5)}=27.2$ m.

The slope is at 30° and the vertical at 90°, so the bisector is at 60° above the horizontal.
check: 400/(9.81*1.5) ~ 27.2
?end

?fr d2
A ball is kicked from ground level and must just clear a wall 3.0 m high that is 4.0 m away. What is the smallest kick speed that works, and what launch angle does it need?
ans: 8.86 m/s at 63.4° above horizontal
hint: Treat the trajectory equation as a quadratic in tan θ and ask when it has exactly one root.
sol:
$v_{\min}^2=g\left(y+\sqrt{x^2+y^2}\right)=9.81(3.0+5.0)=78.5$, so $v_{\min}=8.86$ m/s.

The direction to the wall's top is $\arctan(3/4)=36.9^\circ$. Bisecting that and $90^\circ$ gives $63.4^\circ$.
check: sqrt(9.81*8) ~ 8.86
check: (90+degrees(atan2(3,4)))/2 ~ 63.4
?end

?fr d2
Ship B is 40 km due east of ship A. Ship A sails east at 20 km/h and ship B sails north at 15 km/h. Find the closest they get to each other and when it happens.
ans: 24 km, after 1.28 h
hint: Sit on ship A. What is ship B's velocity in your frame?
sol:
In A's frame B starts at $(40,0)$ and moves with velocity $(-20,15)$ km/h, speed 25 km/h. The perpendicular distance from the origin to this line is

$$d_{\min}=\frac{|40\cdot15-0|}{25}=24\text{ km}$$

The time is the distance along the path to the closest point over the speed: $t=\dfrac{40\cdot20}{25^2}=1.28$ h.
check: 40*15/25 ~ 24
check: 40*20/625 ~ 1.28
?end

?mc d1 B
A car speeds up uniformly from 10 m/s to 30 m/s. Halfway along the distance, its speed is closest to
a) 20 m/s
b) 22 m/s
c) 25 m/s
d) 27 m/s
sol:
$\sqrt{(10^2+30^2)/2}=22.4$ m/s. It passes 20 m/s halfway through the **time**, which is earlier along the road.
check: sqrt(500) ~ 22.4
?end

?mc d1 D
Two trains, 150 m and 250 m long, travel in opposite directions at 20 m/s and 30 m/s on parallel tracks. How long do they take to pass each other completely?
a) 2 s
b) 5 s
c) 40 s
d) 8 s
sol:
They must cover 400 m at a relative speed of 50 m/s.
check: 400/50 ~ 8
?end

=== m2
title: Forces, constraints and circular motion
goal: Set up any force problem quickly, including friction with two blocks, moving pulleys, drag and accelerating frames.
read: 14
---
This is the most common topic on past CAP papers together with energy and momentum. The physics is Physics 20. The difficulty is in the bookkeeping.

### A routine that doesn't fail

1. Draw one diagram per object. Only include forces that something **else** exerts on it.
2. Write the constraint equations (equal accelerations, string lengths, surfaces).
3. Assume friction is static, solve for the friction you would need, **then** compare with $\mu_sN$.
4. Check a limiting case.

Static friction is whatever it needs to be, up to $\mu_sN$. Writing $f=\mu_sN$ before you know the object is about to slip is the most common lost mark in this topic.

### Pulleys and string constraints

Write the total string length in terms of positions and differentiate twice. If a mass $M$ hangs from a movable pulley with two strands, the free end of the string moves twice as far, so its acceleration is $2a$. The force on the pulley is $2T$.

!fig pulley | A movable pulley. The string supports M twice, so the block on the table moves twice as far.

### Effective gravity

In a frame accelerating at $\vec a$, pretend gravity is

$$\vec g_{\text{eff}}=\vec g-\vec a$$

Everything you know about hanging, floating and pendulums then works unchanged. A pendulum in an accelerating bus hangs along $\vec g_{\text{eff}}$, at $\tan\phi=a/g$ from the vertical. A liquid surface is perpendicular to $\vec g_{\text{eff}}$. A helium balloon points **opposite** to $\vec g_{\text{eff}}$, so it leans forward when the bus speeds up.

### Circular motion

There is no separate "centripetal force". Add the real forces; their inward component must equal $mv^2/r$. If the speed is also changing there is a tangential acceleration $a_t$, and friction has to supply both:

$$f=m\sqrt{\left(\frac{v^2}{r}\right)^2+a_t^2}\le\mu_sN$$

A banked curve needs no friction at $\tan\theta=v^2/rg$.

### Drag

- **Linear drag** $F=bv$ (tiny, slow things). Terminal speed $v_t=mg/b$, and the approach is exponential: $v=v_t\left(1-e^{-t/\tau}\right)$ with $\tau=m/b=v_t/g$.
- **Quadratic drag** $F=\tfrac12C\rho Av^2$ (balls, people, cars). $v_t=\sqrt{2mg/C\rho A}$.

For similar shapes $m\propto r^3$ and $A\propto r^2$, so with quadratic drag $v_t\propto\sqrt r$.

### Stretching materials

Stress is $F/A$, strain is $\Delta L/L$, and $E=\text{stress}/\text{strain}$. A rod therefore acts as a spring with $k=EA/L$. A wire of varying thickness has the **same tension** everywhere but the highest stress at its thinnest point.

:::ex Two blocks, pulled on top
Block 1 (2.0 kg) sits on block 2 (5.0 kg), which is on a frictionless floor. Between the blocks $\mu_s=0.40$. You pull block 1 horizontally with force $F$. What is the largest $F$ for which they move together?

The only horizontal force on block 2 is friction from block 1. So block 2's acceleration is at most

$$a_{\max}=\frac{\mu_sm_1g}{m_2}=\frac{0.40(2.0)(9.81)}{5.0}=1.57\text{ m/s}^2$$

Together, $F=(m_1+m_2)a_{\max}=11.0$ N. Notice that you analyse the block friction **drives**, not the one you pull. If you pulled block 2 instead, friction would drive block 1 and the limit would be $\mu_s(m_1+m_2)g$.
:::

:::trap
On a scale, the reading is the normal force. Averaged over a full repeating cycle (juggling, bouncing, breathing), the normal force equals the total weight, because the average acceleration is zero.
:::

### Also worth knowing

- **Pushed blocks in contact:** the force between them is whatever accelerates the block in front, so it depends on which block you push.
- **Throwing a ball up with drag:** on the way up, drag and gravity both point down, so the acceleration is more than $g$. At the top it's exactly $g$. On the way down it's less. The trip down takes longer.
- **Person on the wall of a spinning drum:** the wall's push is the centripetal force and friction holds up the weight, so $\mu\ge gr/v^2$.
- **Tension in a spinning hoop:** a short arc of mass $\lambda R\,\phi$ is pulled inward by $T\phi$, so $T=\lambda v^2=\dfrac{m\omega^2R}{2\pi}$.
- Some materials, such as rubber and putty, resist a fast stretch more than a slow one.

?mc d1 B
A helium balloon floats on a string tied to the floor of a car. The car brakes hard. Relative to the car, the balloon
a) swings toward the front
b) swings toward the rear
c) stays vertical
d) drops to the floor
sol:
Braking means $\vec a$ points backward, so $\vec g_{\text{eff}}=\vec g-\vec a$ tilts toward the front. The balloon points opposite to $\vec g_{\text{eff}}$, so it swings toward the rear. In plainer terms, the dense air piles up at the front and pushes the balloon back.
?end

?mc d1 D
A 2.0 kg block is pressed against a vertical wall by a horizontal 50 N force. The coefficients are $\mu_s=0.30$ and $\mu_k=0.25$. The friction force on the block is
a) 19.6 N up
b) 15 N up
c) 50 N up
d) 12.5 N up
sol:
The largest static friction is $0.30(50)=15$ N, less than the weight of 19.6 N, so the block slides. Kinetic friction is $0.25(50)=12.5$ N.
check: 0.25*50 ~ 12.5
?end

?mc d2 A
A mass $M=4.0$ kg hangs from a movable pulley. The string that carries it is fixed to the ceiling at one end and tied to a block of mass $m=3.0$ kg on a frictionless table at the other. The pulleys are massless. The acceleration of $M$ is
!fig pulley
a) 2.5 m/s²
b) 4.9 m/s²
c) 5.6 m/s²
d) 3.9 m/s²
sol:
If $M$ falls with acceleration $a$, the table block moves with $2a$. Then $T=m(2a)$ and $Mg-2T=Ma$, so $a=\dfrac{Mg}{M+4m}=\dfrac{4(9.81)}{16}=2.45$ m/s².
check: 4*9.81/16 ~ 2.45
?end

?mc d3 C
A car on a flat circular track of radius 50 m speeds up at a constant 3.0 m/s². The coefficient of static friction is 0.80. At what speed do the tires start to slip?
a) 12 m/s
b) 15.7 m/s
c) 19 m/s
d) 19.8 m/s
sol:
The total acceleration can be at most $\mu_sg=7.85$ m/s². So $\left(v^2/r\right)^2=7.85^2-3.0^2$, giving $v^2/r=7.25$ and $v=19.0$ m/s. Forgetting the tangential part gives 19.8.
check: sqrt(50*sqrt((0.8*9.81)**2-9)) ~ 19.0
?end

?mc d2 B
Two solid steel balls fall through air at their terminal speeds. One has twice the radius of the other. With drag proportional to $Av^2$, the larger ball's terminal speed is greater by a factor of
a) 1
b) $\sqrt2$
c) 2
d) 4
sol:
$mg\propto r^3$ and drag $\propto r^2v^2$, so $v^2\propto r$ and the factor is $\sqrt2$.
?end

?fr d2
Continue the worked example: block 1 (2.0 kg) on block 2 (5.0 kg), frictionless floor, with $\mu_k=0.30$ between the blocks. You now pull block 1 with 20 N. Find both accelerations.
ans: 7.1 m/s² (top) and 1.2 m/s² (bottom)
hint: 20 N is past the 11 N limit, so friction is kinetic. It slows block 1 and drives block 2.
sol:
Friction is $0.30(2.0)(9.81)=5.89$ N.

Top: $(20-5.89)/2.0=7.06$ m/s². Bottom: $5.89/5.0=1.18$ m/s².

The top block is faster, so the assumption that it slides forward is consistent.
check: (20-0.3*2*9.81)/2 ~ 7.06
check: 0.3*2*9.81/5 ~ 1.18
?end

?fr d3
A block sits on a wedge with a 30° face. The wedge is accelerated horizontally in the downhill direction, so its face pushes the block along. The coefficient of static friction is 0.20. For what range of accelerations does the block stay at rest on the wedge?
ans: 3.3 m/s² to 8.6 m/s²
hint: Without friction the answer is $a=g\tan\theta$. Friction lets the contact force lean up to $\phi=\arctan\mu$ either side of the normal.
sol:
The contact force makes an angle between $\theta-\phi$ and $\theta+\phi$ with the vertical, where $\phi=\arctan0.20=11.3^\circ$. Its vertical part balances $mg$ and its horizontal part gives $ma$, so

$$g\tan(\theta-\phi)\le a\le g\tan(\theta+\phi)$$

That is $9.81\tan18.7^\circ=3.3$ to $9.81\tan41.3^\circ=8.6$ m/s². The friction-angle trick replaces two sets of simultaneous equations.
check: 9.81*tan(radians(30)-atan(0.2)) ~ 3.32
check: 9.81*tan(radians(30)+atan(0.2)) ~ 8.62
?end

?fr d3
A raindrop with linear drag has terminal speed 4.0 m/s. It starts from rest. How long does it take to reach 95% of terminal speed, and how far has it fallen by then?
ans: 1.22 s, 3.3 m
hint: The time constant is $\tau=v_t/g$. Integrate $v(t)$ for the distance.
sol:
$\tau=v_t/g=4.0/9.81=0.408$ s. Setting $1-e^{-t/\tau}=0.95$ gives $t=\tau\ln20=1.22$ s.

$$x=\int_0^tv\,dt=v_t\left[t-\tau\left(1-e^{-t/\tau}\right)\right]=4.0\left[1.22-0.408(0.95)\right]=3.3\text{ m}$$

Quick check: in vacuum it would fall 7.3 m in that time, so 3.3 m is sensible.
check: 4/9.81*log(20) ~ 1.22
check: 4*(4/9.81*log(20)-4/9.81*0.95) ~ 3.34
?end

?mc d2 C
Riders stand against the inside wall of a spinning drum of radius 3.0 m. The floor drops away. With $\mu_s=0.40$, the slowest wall speed that keeps them from sliding is
a) 3.4 m/s
b) 5.4 m/s
c) 8.6 m/s
d) 12 m/s
sol:
The wall pushes with $N=mv^2/r$ and friction must hold $mg$: $v^2=\dfrac{gr}\mu=\dfrac{9.81(3.0)}{0.40}$, so $v=8.6$ m/s.
check: sqrt(9.81*3/0.4) ~ 8.58
?end

?mc d2 A
A ball is thrown straight up, and air drag grows with speed. Its acceleration has the greatest magnitude
a) just after it leaves the hand
b) at the top
c) halfway down
d) just before it lands
sol:
On the way up drag and gravity both point down, and drag is largest when the ball is fastest. On the way down they oppose each other.
?end

?mc d3 B
A thin hoop of mass 0.50 kg and radius 0.20 m spins about its centre at 100 rad/s. The tension in the hoop is about
a) 16 N
b) 160 N
c) 500 N
d) 1000 N
sol:
$T=\dfrac{m\omega^2R}{2\pi}=\dfrac{0.50(10^4)(0.20)}{6.28}=159$ N. Half the hoop needs centripetal force, and it is pulled at two ends.
check: 0.5*1e4*0.2/(2*pi) ~ 159
?end

=== m3
title: Energy, momentum and collisions
goal: Decide what is conserved in seconds, and use the centre-of-mass frame to make collisions trivial.
read: 14
---
### Which law?

- **Momentum** is conserved whenever external impulses are negligible. That includes every short collision, elastic or not.
- **Mechanical energy** is conserved when no friction, drag or inelastic deformation acts.
- If a problem has a collision followed by a swing or slide, use momentum for the first stage and energy for the second. Never use energy across a sticking collision.

A force acting over a **distance** changes kinetic energy. Acting over a **time**, it changes momentum. Since $K=p^2/2m$, equal impulses give the lighter object more kinetic energy.

### Elastic collisions in one line

In the centre-of-mass (CM) frame, an elastic collision just reverses every velocity. Back in the lab,

$$v_i'=2V_{cm}-v_i,\qquad V_{cm}=\frac{m_1v_1+m_2v_2}{m_1+m_2}$$

Two results worth knowing cold:

- The **relative velocity reverses**: the approach speed equals the separation speed.
- Hitting something very heavy that moves at $V$ changes your velocity from $v$ to $2V-v$.

When mass $m_1$ hits stationary $m_2$ head-on, the fraction of energy transferred is

$$\frac{4m_1m_2}{(m_1+m_2)^2}$$

which is 100% only for equal masses.

### Inelastic losses

All the energy that can be lost is the kinetic energy in the CM frame, $\tfrac12\mu v_{\text{rel}}^2$ with reduced mass $\mu=\dfrac{m_1m_2}{m_1+m_2}$. A sticking collision loses all of it. With coefficient of restitution $e$, the fraction $1-e^2$ of it is lost.

### Momentum flow

A stream delivers momentum continuously. If mass flows at rate $\dot m$ and its velocity changes by $\Delta v$,

$$F=\dot m\,\Delta v$$

For a jet of density $\rho$, area $A$ and speed $v$, $\dot m=\rho Av$. If it stops at a wall, $F=\rho Av^2$. If it bounces straight back, double it. The same idea covers rain, rockets, wind and light.

### Power

$P=Fv$. At constant power on level ground without drag, $\tfrac12mv^2=Pt$, so $v\propto\sqrt t$.

:::ex Sand on a conveyor
Sand falls vertically at rate $\dot m$ onto a belt moving at $v$. How much extra power does the motor need?

The belt must give each kilogram horizontal momentum $v$, so $F=\dot mv$ and the power is $Fv=\dot mv^2$. The sand only gains kinetic energy at rate $\tfrac12\dot mv^2$. The other half becomes heat, because the sand has to skid until it matches the belt. The split is exactly half and half whatever the friction coefficient is.
:::

:::ex Minimum height for a loop
A block slides without friction into a loop of radius $R$. At the top the normal force is zero in the critical case, so $v^2=gR$. Energy from height $h$: $g(h-2R)=\tfrac12gR$, so $h=\tfrac52R$. A rolling ball needs a little more; see the rolling lesson.
:::

### Also worth knowing

- **Glancing bounce off a smooth moving surface:** only the velocity component at right angles to the surface changes. Reverse it in the surface's frame. The component along the surface stays the same.
- **The tablecloth trick:** friction gives the plate an impulse $\mu mg\,\Delta t$. If $\Delta t$ is tiny, so is the plate's speed.
- Climbing a slope at speed $v$ costs $mgv\sin\theta$ on top of drag. Coasting down at constant speed means drag equals $mg\sin\theta$.

?mc d1 D
A 60 g ball moving at 10 m/s meets a truck coming toward it at 15 m/s. The collision is elastic. The ball rebounds at
a) 10 m/s
b) 25 m/s
c) 30 m/s
d) 40 m/s
sol:
Take the truck's direction as positive. The ball has $v=-10$ and the truck $V=+15$. Then $v'=2V-v=30+10=40$ m/s. Check: they approach at 25 and separate at $40-15=25$.
check: 2*15+10 ~ 40
?end

?mc d2 B
Sand lands on a horizontal conveyor belt at 20 kg/s. The belt runs at 3.0 m/s. The extra motor power needed is
a) 90 W
b) 180 W
c) 60 W
d) 360 W
sol:
$\dot mv^2=20(9.0)=180$ W. The answer 90 W counts only the kinetic energy and misses the heat from skidding.
check: 20*9 ~ 180
?end

?mc d2 C
Two crates have equal kinetic energy, and one has four times the mass of the other. Equal friction forces bring them to rest. The heavier crate's stopping **time** compared with the lighter one's is
a) the same
b) half
c) twice as long
d) four times as long
sol:
$p=\sqrt{2mK}$, so the heavier crate has twice the momentum. Equal force means twice the time. The stopping **distances** are equal, because the energies are equal.
?end

?mc d2 A
A 10 g bullet at 400 m/s embeds in a 1.99 kg block hanging on long strings. The block rises by
a) 0.20 m
b) 0.41 m
c) 2.0 m
d) 41 m
sol:
Momentum: $0.010(400)=2.00v$, so $v=2.0$ m/s. Energy after the collision: $h=v^2/2g=0.204$ m. Using energy for the whole thing gives 41 m, which is why that option is there.
check: (0.01*400/2)**2/(2*9.81) ~ 0.204
?end

?mc d2 D
A cart of mass $m$ hits and sticks to a stationary cart of mass $3m$. The fraction of the kinetic energy lost is
a) 1/4
b) 1/2
c) 2/3
d) 3/4
sol:
The loss is $\tfrac12\mu v^2$ with $\mu=\tfrac{3m^2}{4m}=\tfrac34m$, so $\tfrac34$ of the original $\tfrac12mv^2$.
?end

?fr d2
A water jet of area 5.0 cm² and speed 30 m/s hits a flat plate and stops dead (it runs off sideways). (a) Find the force on the plate at rest. (b) The plate now moves away from the jet at 10 m/s. Find the force and the power delivered. (c) What plate speed gets the most power?
ans: (a) 450 N, (b) 200 N and 2.0 kW, (c) 10 m/s, one third of the jet speed
hint: In the plate's frame the water arrives more slowly, and less water arrives each second.
sol:
(a) $F=\rho Av^2=1000(5.0\times10^{-4})(900)=450$ N.

(b) Relative speed is 20 m/s, and it enters twice: once in $\dot m$ and once in $\Delta v$. $F=\rho A(v-u)^2=200$ N and $P=Fu=2.0$ kW.

(c) $P\propto u(v-u)^2$. Setting the derivative to zero gives $(v-u)(v-3u)=0$, so $u=v/3=10$ m/s.
check: 1000*5e-4*900 ~ 450
check: 1000*5e-4*400*10 ~ 2000
?end

?fr d2
A 1.0 kg block slides down the curved, frictionless face of a 4.0 kg wedge from a height of 0.80 m. The wedge is free to slide on a frictionless floor, and the block leaves moving horizontally. Find the final speeds of both.
ans: block 3.54 m/s, wedge 0.89 m/s the other way
hint: Horizontal momentum is conserved and starts at zero. Energy is conserved too.
sol:
$mv=MV$ and $mgh=\tfrac12mv^2+\tfrac12MV^2$. Substituting $V=mv/M$,

$$v=\sqrt{2gh\,\frac{M}{M+m}}=\sqrt{2(9.81)(0.80)(0.80)}=3.54\text{ m/s}$$

and $V=v/4=0.89$ m/s. As $M\to\infty$ this returns the usual $\sqrt{2gh}$.
check: sqrt(2*9.81*0.8*0.8) ~ 3.54
check: sqrt(2*9.81*0.8*0.8)/4 ~ 0.886
?end

?fr d3
A ball dropped from 2.0 m bounces with coefficient of restitution 0.80 each time. Find the total distance it travels and the total time before it stops.
ans: 9.1 m, 5.7 s
hint: Each bounce multiplies speed by $e$, time by $e$, and height by $e^2$. Sum two geometric series.
sol:
Heights go $h, e^2h, e^4h\dots$ and each bounce after the first is travelled twice:

$$D=h+2h\left(e^2+e^4+\dots\right)=h\,\frac{1+e^2}{1-e^2}=2.0\cdot\frac{1.64}{0.36}=9.1\text{ m}$$

With $t_0=\sqrt{2h/g}=0.639$ s,

$$T=t_0+2t_0\left(e+e^2+\dots\right)=t_0\,\frac{1+e}{1-e}=0.639(9)=5.7\text{ s}$$

Infinitely many bounces, finite time.
check: 2*1.64/0.36 ~ 9.11
check: sqrt(4/9.81)*9 ~ 5.75
?end

?mc d3 D
A ball approaches a smooth wall with velocity components 4.0 m/s toward the wall and 3.0 m/s along it. The wall, which is very heavy, moves toward the ball at 2.0 m/s. The bounce is elastic. The ball leaves with speed
a) 5.0 m/s
b) 6.7 m/s
c) 7.6 m/s
d) 8.5 m/s
sol:
Along the wall nothing changes: 3.0 m/s. At right angles, the approach speed is 6.0 relative to the wall, so it leaves at $6.0+2.0=8.0$ m/s. The speed is $\sqrt{8.0^2+3.0^2}=8.5$ m/s.
check: hypot(8,3) ~ 8.54
?end

?mc d1 A
A cyclist and bike of total mass 80 kg climb a road that rises 5.0 m for every 100 m of road, at 5.0 m/s. Compared with riding on the level at the same speed, the extra power needed is about
a) 200 W
b) 390 W
c) 20 W
d) 80 W
sol:
$mgv\sin\theta=80(9.81)(5.0)(0.050)=196$ W.
check: 80*9.81*5*0.05 ~ 196
?end

=== m4
title: Oscillations
goal: Find the frequency of anything that wobbles, using forces or energy.
read: 12
---
### The test for simple harmonic motion

If the net force toward equilibrium is $F=-k_{\text{eff}}x$, then $\omega=\sqrt{k_{\text{eff}}/m}$. The job is always the same: displace by a small $x$, find the restoring force to first order, and read off $k_{\text{eff}}$.

The energy version handles rolling, rotation and liquids. If you can write the total energy as

$$E=\tfrac12A\dot q^2+\tfrac12Bq^2+\text{const}$$

for any coordinate $q$, then $\omega=\sqrt{B/A}$. $A$ is the effective mass and $B$ the effective stiffness. For a potential $U(x)$ with a minimum at $x_0$, $k_{\text{eff}}=U''(x_0)$.

### Springs in combination

| Arrangement | Effective constant |
|---|---|
| Parallel (share the load) | $k_1+k_2$ |
| Series (same force, stretches add) | $\dfrac{k_1k_2}{k_1+k_2}$ |
| Mass between two fixed springs | $k_1+k_2$ |
| Spring cut to fraction $1/n$ of its length | $nk$ |

Hanging a mass vertically only moves the equilibrium. The frequency stays $\sqrt{k/m}$.

### Peak values

For amplitude $X$: $v_{\max}=\omega X$ and $a_{\max}=\omega^2X$. Energy is $\tfrac12kX^2$, and the average kinetic and potential energies are equal.

### Pendulums

$T=2\pi\sqrt{L/g}$, with $g_{\text{eff}}$ in an accelerating frame. For small changes use

$$\frac{\Delta T}{T}=\frac12\frac{\Delta L}{L}-\frac12\frac{\Delta g}{g}$$

A rigid body swinging about a pivot a distance $d$ from its centre of mass has $T=2\pi\sqrt{I/mgd}$, with $I$ taken about the pivot.

:::ex Liquid sloshing in a U-tube
Liquid fills a total length $L$ of a U-tube with uniform cross-section $A$. Push one side down by $x$. The other side rises by $x$, and the unbalanced column of height $2x$ pulls it back:

$$F=-\rho A(2x)g=-(2\rho Ag)x$$

The whole liquid moves, so the mass is $\rho AL$ and $\omega=\sqrt{2g/L}$. Density and area cancel. This is the same as a pendulum of length $L/2$.
:::

:::trap
"Is it exactly simple harmonic?" is a favourite follow-up. It is exact only if the restoring force is exactly proportional to displacement. A mass on an ideal spring: yes. A pendulum, or a mass pulled sideways on a stretched cord: only for small amplitudes.
:::

### Also worth knowing

- **Endless combinations of springs** turn into a geometric series. Springs $k,2k,4k,\dots$ end to end give $\dfrac1{k_{\text{eff}}}=\dfrac1k\left(1+\tfrac12+\tfrac14+\dots\right)=\dfrac2k$.
- **In orbit** a pendulum doesn't swing, because $g_{\text{eff}}=0$, but a mass on a spring keeps the same period. Astronauts are weighed that way.

?mc d2 C
A spring is cut into three equal pieces. The same mass is attached to all three pieces in parallel. Its frequency compared with the original spring is
a) $\sqrt3$ times
b) 9 times
c) 3 times
d) the same
sol:
Each piece has constant $3k$. Three in parallel give $9k$. Frequency goes as $\sqrt k$, so it triples.
check: sqrt(9) ~ 3
?end

?mc d1 A
Springs of constants $k$ and $2k$ are joined end to end. The combination has constant
a) $\tfrac23k$
b) $\tfrac32k$
c) $3k$
d) $\tfrac13k$
sol:
Series: $\dfrac{(k)(2k)}{3k}=\tfrac23k$. A series combination is always softer than its softest spring.
?end

?mc d2 D
A simple pendulum has period $T$. In an elevator accelerating **upward** at $g/3$ its period is
a) $1.15T$
b) $1.33T$
c) $0.75T$
d) $0.87T$
sol:
$g_{\text{eff}}=\tfrac43g$, so the period changes by $\sqrt{3/4}=0.87$.
check: sqrt(3/4) ~ 0.866
?end

?mc d1 B
A mass on a spring oscillates with amplitude 5.0 cm and maximum speed 0.50 m/s. Its period is
a) 0.10 s
b) 0.63 s
c) 1.6 s
d) 10 s
sol:
$\omega=v_{\max}/X=10$ rad/s, so $T=2\pi/10=0.63$ s.
check: 2*pi/10 ~ 0.628
?end

?mc d2 C
A coin rests on a horizontal plate that oscillates vertically at 2.0 Hz. The largest amplitude for which the coin never leaves the plate is
a) 1.6 cm
b) 2.5 cm
c) 6.2 cm
d) 25 cm
sol:
The coin leaves when the plate's downward acceleration exceeds $g$ (at the top). $\omega^2X=g$ gives $X=9.81/(4\pi)^2=6.2$ cm.
check: 9.81/(4*pi)**2 ~ 0.0621
?end

?fr d2
A buoy is a uniform vertical cylinder that floats with 0.40 m of its length under water. Find the period of small vertical bobbing. Ignore drag and the motion of the water.
ans: 1.27 s
hint: Pushed down by $x$, the extra buoyant force is $\rho Agx$. Write the mass using the floating condition.
sol:
$k_{\text{eff}}=\rho_wAg$. Floating means $m=\rho_wAd$ with $d=0.40$ m. So $\omega=\sqrt{g/d}$ and

$$T=2\pi\sqrt{\frac dg}=2\pi\sqrt{\frac{0.40}{9.81}}=1.27\text{ s}$$

Within its limits (the cylinder never fully submerges or leaves the water) this motion is exactly simple harmonic.
check: 2*pi*sqrt(0.4/9.81) ~ 1.27
?end

?fr d2
A 10 g bead is fixed at the middle of a light string 1.0 m long, stretched between two walls with tension 30 N. The bead is pulled slightly sideways and released. Find the frequency. Ignore gravity.
ans: 17 Hz
hint: For a small sideways displacement $x$ the tension barely changes. What is its sideways component?
sol:
Each half has length $\ell=0.50$ m. The sideways component of each tension is $F_T\,x/\ell$, so $k_{\text{eff}}=2F_T/\ell=120$ N/m.

$$f=\frac1{2\pi}\sqrt{\frac{120}{0.010}}=17\text{ Hz}$$

This works only for small $x$. For larger displacements the string stretches, the tension rises, and the motion stops being simple harmonic.
check: sqrt(2*30/0.5/0.01)/(2*pi) ~ 17.4
?end

?fr d3
A pendulum clock keeps perfect time at sea level. It is carried to the top of a 2.0 km mountain at the same temperature. Does it run fast or slow, and by how much per day? Treat the mountain as a point above the Earth's surface.
ans: Slow, by about 27 s per day
hint: Find the fractional change in $g$ from $g\propto1/r^2$, then halve it.
sol:
$\dfrac{\Delta g}{g}=-\dfrac{2h}{R}$, so $\dfrac{\Delta T}{T}=+\dfrac hR=\dfrac{2.0}{6370}=3.14\times10^{-4}$.

Each swing takes longer, so the clock runs slow by $3.14\times10^{-4}\times86\,400=27$ s per day.
check: 2000/6.37e6*86400 ~ 27.1
?end

?mc d2 C
A mass hung gently on a spring stretches it by 10 cm. It is then pulled down a little and released. Its period is about
a) 0.10 s
b) 0.32 s
c) 0.63 s
d) 2.0 s
sol:
At rest $kx_0=mg$, so $\omega^2=k/m=g/x_0$ and $T=2\pi\sqrt{x_0/g}=0.63$ s. You need neither the mass nor the spring constant.
check: 2*pi*sqrt(0.1/9.81) ~ 0.634
?end

?mc d2 A
Springs of constants $k$, $2k$, $4k$, $8k$ and so on, without end, are joined end to end. The whole chain acts like one spring of constant
a) $k/2$
b) $k$
c) $2k$
d) $0$
sol:
In series the inverses add: $\dfrac1k\left(1+\tfrac12+\tfrac14+\dots\right)=\dfrac2k$.
check: 1/sum(0.5**i for i in range(60)) ~ 0.5
?end

?mc d1 D
A pendulum and a mass on a spring each have a period of 1.0 s on the ground. In a space station in orbit their periods are
a) both 1.0 s
b) pendulum 1.0 s, and the mass on the spring doesn't oscillate
c) both longer than 1.0 s
d) mass on a spring 1.0 s, and the pendulum doesn't oscillate
sol:
The pendulum needs weight to pull it back, and in free fall it has none. The spring pulls just as it did on the ground.
?end

=== m5
title: Gravity and orbits
goal: Solve any orbit question with energy, angular momentum and Kepler's third law.
read: 12
---
### The surface trick

You rarely need $G$ and $M$ separately. Since $g=GM/R^2$ at the surface, replace $GM$ with $gR^2$ everywhere.

### Circular orbits

$$v=\sqrt{\frac{GM}{r}}=\sqrt{\frac{gR^2}{r}},\qquad T^2=\frac{4\pi^2}{GM}r^3,\qquad E=-\frac{GMm}{2r}$$

For a circular orbit $K=-E$ and $U=2E$. That explains the **drag paradox**: air drag removes energy, $E$ becomes more negative, $r$ shrinks, and the satellite **speeds up**.

### Elliptical orbits

Replace $r$ with the semi-major axis $a$: $E=-\dfrac{GMm}{2a}$ and $T^2\propto a^3$. The energy depends only on $a$, not on the shape. At the closest and farthest points the velocity is perpendicular to the radius, so angular momentum gives

$$v_pr_p=v_ar_a,\qquad r_p+r_a=2a$$

!fig orbit | At the two ends of the long axis the velocity is perpendicular to the radius.

### Escape

Set $E=0$: $v_{\text{esc}}=\sqrt{2GM/r}=\sqrt2\,v_{\text{circ}}$ at the same radius. Escape speed doesn't depend on direction, as long as you miss the planet.

### Inside and outside

A spherical shell pulls on outside objects as if it were a point, and exerts **no** force on anything inside it. So inside a uniform planet only the mass below you counts and $g\propto r$.

In terms of density, surface gravity is $g=\tfrac43\pi G\rho R$. A spinning body holds together only if gravity at the equator can supply the centripetal acceleration: $\omega^2\le\tfrac43\pi G\rho$. The radius cancels.

:::ex Raising an orbit
A satellite in a circular orbit fires its engine briefly, forward. What happens?

Its speed is now more than circular speed at that radius, so it climbs. The burn point becomes the **closest** point of a new ellipse. Half an orbit later it's at its farthest point, moving slower than it did originally. To circularise there, it must fire forward again. Every burn leaves the orbit passing through the point where the burn happened.
:::

:::trap
Height above the surface is not the orbital radius. Add the Earth's radius before doing anything else.
:::

### Also worth knowing

- Light itself can't escape from a mass squeezed inside $R=\dfrac{2GM}{c^2}$, which you get by setting $v_{\text{esc}}=c$.
- At the equator the Earth's rotation lowers the measured $g$ by $\omega^2R=0.034$ m/s².
- **Escaping a planet and then its star:** energy near the planet gives $v_{\text{launch}}^2=v_{\text{esc}}^2+v_\infty^2$, where $v_\infty$ is the speed left over, relative to the planet. Launching forward along the planet's orbit, you need $v_\infty=(\sqrt2-1)v_{\text{orbit}}$ to leave the star as well.
- Two bodies always pull on each other with equal forces, whatever their masses.

?mc d1 C
A planet has the same density as Earth and twice the radius. Its escape speed compared with Earth's is
a) the same
b) $\sqrt2$ times
c) 2 times
d) 4 times
sol:
$v_{\text{esc}}=\sqrt{2GM/R}$ and $M\propto R^3$, so $v_{\text{esc}}\propto R$.
?end

?mc d1 D
A satellite is moved from a circular orbit of radius $r$ to one of radius $4r$. Its orbital period increases by a factor of
a) 2
b) 4
c) 6
d) 8
sol:
$T\propto r^{3/2}$ and $4^{3/2}=8$.
?end

?mc d2 A
A comet's distance from the Sun varies from 0.50 AU to 7.5 AU. Its orbital period is about
a) 8 years
b) 4 years
c) 16 years
d) 21 years
sol:
$2a=0.50+7.5$, so $a=4.0$ AU and $T=a^{3/2}=8.0$ years.
check: ((0.5+7.5)/2)**1.5 ~ 8
?end

?mc d2 B
A satellite in low circular orbit loses energy slowly to air drag. As this happens
a) its speed falls and its period rises
b) its speed rises and its period falls
c) its speed and period both fall
d) its speed is unchanged because orbits are frictionless
sol:
Total energy falls, so $r$ falls. Smaller $r$ means greater speed and a shorter period. The lost gravitational energy is twice the gain in kinetic energy; the rest becomes heat.
?end

?mc d2 C
Using only $g=9.81$ m/s², $R=6370$ km and the length of the day, the radius of a geostationary orbit is about
a) $1.3\times10^7$ m
b) $3.6\times10^7$ m
c) $4.2\times10^7$ m
d) $3.8\times10^8$ m
sol:
$r^3=\dfrac{gR^2T^2}{4\pi^2}$ gives $r=4.2\times10^7$ m. The answer $3.6\times10^7$ m is the **altitude**.
check: (9.81*6.37e6**2*86400**2/(4*pi**2))**(1/3) ~ 4.22e7
?end

?fr d2
A projectile is fired straight up from the Earth's surface at half the escape speed. How high does it go? Ignore the atmosphere and rotation.
ans: One third of the Earth's radius, about 2120 km
hint: Don't use $mgh$. Write $v^2=\tfrac14\cdot2GM/R$ and conserve energy.
sol:
$$\tfrac12\cdot\frac14\cdot\frac{2GM}{R}-\frac{GM}{R}=-\frac{GM}{r}\quad\Rightarrow\quad\frac1r=\frac{3}{4R}$$

So $r=\tfrac43R$ and $h=R/3=2120$ km. Using $mgh$ would give $R/4$, an underestimate, because gravity weakens on the way up.
check: 6370/3 ~ 2123
?end

?fr d2
A frictionless tunnel runs through the centre of a uniform, non-rotating Earth. You drop a ball in. Show that it oscillates harmonically, and find how long it takes to reach the other side.
ans: 42 minutes
hint: Inside, only the mass closer to the centre pulls. Write $g(r)$.
sol:
The mass inside radius $r$ is $M(r/R)^3$, so $g(r)=\dfrac{GM(r/R)^3}{r^2}=g\dfrac rR$. The force is proportional to displacement, so the motion is simple harmonic with $\omega=\sqrt{g/R}$.

$$T=2\pi\sqrt{\frac Rg}=5060\text{ s}=84.4\text{ min}$$

One crossing takes half of that, 42 min. This equals the period of a satellite skimming the surface, and it's the same for any straight tunnel.
check: pi*sqrt(6.37e6/9.81)/60 ~ 42.2
?end

?fr d3
At its closest approach, 300 km above the surface, a satellite moves at 9.50 km/s. Find the altitude and speed at its farthest point. Use $R=6370$ km and $GM=3.98\times10^{14}$ m³/s².
ans: about 14 300 km altitude, 3.06 km/s
hint: Get the semi-major axis from the energy, then use $r_a=2a-r_p$ and angular momentum.
sol:
$r_p=6.67\times10^6$ m. Energy per kilogram:

$$\varepsilon=\tfrac12v^2-\frac{GM}{r_p}=4.513\times10^7-5.967\times10^7=-1.454\times10^7\text{ J/kg}$$

$a=\dfrac{GM}{2|\varepsilon|}=1.368\times10^7$ m, so $r_a=2a-r_p=2.07\times10^7$ m, an altitude of about 14 300 km.

$v_a=v_p\,r_p/r_a=9.50(6.67/20.7)=3.06$ km/s.
check: (2*3.98e14/(2*(3.98e14/6.67e6-9500**2/2))-6.67e6-6.37e6)/1e3 ~ 14320
check: 9.5*6.67e6/(2*3.98e14/(2*(3.98e14/6.67e6-9500**2/2))-6.67e6) ~ 3.06
?end

?mc d1 B
Because the Earth rotates, a scale at the equator reads less than it would on a non-rotating Earth. The measured value of $g$ is lower by about
a) 0.0034 m/s²
b) 0.034 m/s²
c) 0.34 m/s²
d) 3.4 m/s²
sol:
$\omega^2R=\left(7.29\times10^{-5}\right)^2(6.37\times10^6)=0.034$ m/s².
check: (2*pi/86164)**2*6.37e6 ~ 0.0339
?end

