=== w1
title: Waves, sound and Doppler
goal: Read wave graphs correctly, find resonances, and use the Doppler formula without sign errors.
read: 11
---
### Moving waves

$v=f\lambda$. The **source** sets the frequency and the **medium** sets the speed. When a wave enters a new medium, $f$ stays and $\lambda$ changes.

- String: $v=\sqrt{F_T/\mu}$, with $\mu$ the mass per length.
- Sound in a gas: $v=\sqrt{\gamma RT/M}$, so it grows as $\sqrt T$ and doesn't depend on pressure.

The medium's particles move only at right angles to the wave's direction (transverse) or back and forth along it (longitudinal). For a wave travelling right, the particle velocity at a point is

$$v_y=-v\cdot(\text{slope of the snapshot})$$

A quick way to see it: sketch the wave shifted slightly forward and see whether the point has moved up or down.

!fig wave | The dashed curve is the wave a moment later. Point P is moving down, and point Q is moving up.

### Phase

Two points a distance $\Delta x$ apart **along the direction of travel** differ in phase by $2\pi\Delta x/\lambda$. If a line of sensors is at angle $\theta$ to the direction of travel, use $\Delta x\cos\theta$.

### Standing waves

- String fixed at both ends, or a pipe open at both ends: $f_n=\dfrac{nv}{2L}$, $n=1,2,3,\dots$
- Pipe closed at one end: $f_n=\dfrac{nv}{4L}$, **odd** $n$ only.

Neighbouring nodes are $\lambda/2$ apart. You can measure the speed of light with a microwave oven this way: melted spots are half a wavelength apart, and the frequency is on the label.

If a weight stretches a string and the string is driven at a fixed frequency, the number of loops satisfies $n\propto1/\sqrt{F_T}$. Lowering the tension **raises** the number of loops.

### Beats

Two close frequencies beat at $|f_1-f_2|$.

### Doppler

$$f'=f\,\frac{v\pm v_{\text{observer}}}{v\mp v_{\text{source}}}$$

Use the upper signs for moving **toward** each other. Check the sign by asking whether the pitch should go up. The speeds are relative to the **medium**, so a moving source and a moving observer don't give quite the same answer.

For light with $v\ll c$: $\dfrac{\Delta\lambda}\lambda\approx\dfrac vc$.

### Intensity

From a small source in open space, $I=P/4\pi r^2$. In two dimensions (ripples on a pond) it falls only as $1/r$. Intensity is proportional to amplitude squared.

:::ex An echo from a wall
A car drives at $u$ toward a wall, sounding a horn at $f$. The wall receives $f\dfrac v{v-u}$ and reflects the same frequency. The driver, moving toward the wall, hears that raised again by $\dfrac{v+u}v$. The result is $f\dfrac{v+u}{v-u}$. Every reflection problem is two Doppler shifts in a row.
:::

:::trap
Changing the amplitude never changes the speed or frequency of an ordinary wave.
:::

### Also worth knowing

- **Adding two equal waves** with phase difference $\phi$ gives amplitude $2A\cos(\phi/2)$, with the same frequency, wavelength and speed. A quarter cycle apart gives $\sqrt2A$.
- **Light is an electromagnetic wave:** $\vec E$ and $\vec B$ are at right angles to each other and to the direction of travel, they peak together, and $E=cB$. From longest wavelength to shortest: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.
- Sound needs a medium and light doesn't. Solids carry both longitudinal and transverse waves. Inside a fluid, only longitudinal ones travel.

?mc d1 B
The tension in a guitar string is made four times as large. Its fundamental frequency
a) is unchanged
b) doubles
c) becomes four times as high
d) halves
sol:
$v=\sqrt{F_T/\mu}$ doubles, and $f=v/2L$.
?end

?mc d2 D
A pipe closed at one end is 0.85 m long, and the speed of sound is 340 m/s. Its two lowest resonances are at
a) 200 Hz and 400 Hz
b) 100 Hz and 200 Hz
c) 200 Hz and 600 Hz
d) 100 Hz and 300 Hz
sol:
$f_1=340/(4\cdot0.85)=100$ Hz, and only odd multiples are allowed.
check: 340/(4*0.85) ~ 100
?end

?mc d1 A
A siren emits 700 Hz and approaches you at 30 m/s. The speed of sound is 340 m/s. You hear
a) 768 Hz
b) 762 Hz
c) 643 Hz
d) 700 Hz
sol:
Moving source: $700\cdot\dfrac{340}{340-30}=768$ Hz. The answer 762 Hz is what you would hear if **you** moved toward a stationary siren.
check: 700*340/310 ~ 767.7
check: 700*370/340 ~ 761.8
?end

?mc d2 C
In a snapshot of a transverse wave travelling to the right, a point on the string is at zero displacement and the curve there slopes **upward** to the right. That point is
a) at rest
b) moving up at its greatest speed
c) moving down at its greatest speed
d) moving to the right
sol:
$v_y=-v\times$ slope, and the slope is positive and at its steepest. Shift the curve right a little and the point's new height is lower.
?end

?mc d2 A
A child makes circular ripples on a large, shallow pond. Ignoring energy losses, the **amplitude** of the ripples falls with distance $r$ as
a) $1/\sqrt r$
b) $1/r$
c) $1/r^2$
d) it stays the same
sol:
The energy spreads around a circle of circumference $2\pi r$, so the intensity goes as $1/r$. Amplitude is the square root of that.
?end

?fr d2
An ambulance with a 500 Hz siren drives at 20 m/s toward a large flat wall. What frequency does the driver hear in the echo? What beat frequency is heard? The speed of sound is 340 m/s.
ans: 563 Hz, with 63 beats per second
hint: Apply two shifts: first the moving source, then the moving observer.
sol:
$500\cdot\dfrac{340+20}{340-20}=562.5$ Hz. The driver hears the siren itself at 500 Hz, since source and observer move together. The difference is 62.5 Hz, too fast to hear as separate beats; it sounds rough.
check: 500*360/320 ~ 562.5
?end

?fr d2
A 1.0 m string of mass 5.0 g is under 80 N of tension. Find the frequency of its third harmonic. Where could you touch it lightly without stopping that harmonic?
ans: 190 Hz; at 1/3 or 2/3 of its length
hint: Nodes are the points that don't move anyway.
sol:
$v=\sqrt{80/0.0050}=126$ m/s and $f_3=\dfrac{3v}{2L}=190$ Hz. The third harmonic has nodes at one third and two thirds, so touching there leaves it alone but kills the fundamental. Guitarists play harmonics this way.
check: 3*sqrt(80/0.005)/2 ~ 189.7
?end

?fr d2
A hydrogen line with laboratory wavelength 656.3 nm is seen at 662.9 nm in a galaxy's spectrum. Find the galaxy's speed. The line is also broadened by ±0.11 nm. If that comes from the galaxy's rotation, how fast is its edge moving?
ans: 3.0 × 10⁶ m/s away from us; about 50 km/s
hint: The shift of the centre gives the overall motion. The spread gives the motion toward and away from us.
sol:
$v=c\dfrac{6.6}{656.3}=3.0\times10^6$ m/s. Longer wavelength means it's receding.

One edge moves toward us and the other away, relative to the centre: $v_{\text{rot}}=c\dfrac{0.11}{656.3}=5.0\times10^4$ m/s.
check: 3e8*6.6/656.3 ~ 3.02e6
check: 3e8*0.11/656.3 ~ 5.03e4
?end

?mc d2 B
Two waves with the same amplitude $A$, wavelength and direction are a quarter of a cycle out of step. Together they make a wave of amplitude
a) $2A$
b) $\sqrt2A$
c) $A$
d) 0
sol:
$2A\cos45^\circ=\sqrt2A$. The wavelength, frequency and speed are unchanged.
check: 2*cos(radians(45)) ~ 1.414
?end

?mc d1 C
Which statement about a light wave in vacuum is correct?
a) The electric and magnetic fields are parallel.
b) The magnetic field peaks where the electric field is zero.
c) The two fields are at right angles and peak together.
d) Only the electric field moves.
sol:
They are in step, at right angles to each other and to the direction of travel, with $E=cB$.
?end

=== w2
title: Mirrors, refraction and lenses
goal: Trace rays quickly, chain lenses together, and use Snell's law for anything that bends.
read: 13
---
Geometric optics is about 7% of the multiple choice, and 4 of the 36 long problems on the mapped papers are built on it.

### Plane mirrors

- The image is as far behind the mirror as the object is in front.
- For a ray bouncing between mirrors, **unfold**: reflect the room instead of the ray and draw one straight line.
- Turning a mirror by $\phi$ turns the reflected ray by $2\phi$.
- Two mirrors at angle $\theta$ give $\dfrac{360^\circ}\theta-1$ images when that comes out even.

### Refraction

$n_1\sin\theta_1=n_2\sin\theta_2$, with angles from the **normal**. $n=c/v$. For small angles, $n_1\theta_1\approx n_2\theta_2$, which gives apparent depth $=\dfrac{\text{real depth}}n$.

Snell's law works for any wave: $\dfrac{\sin\theta_1}{v_1}=\dfrac{\sin\theta_2}{v_2}$. Sound goes **faster** in water than in air, so it bends away from the normal going in.

Total internal reflection happens going from slow to fast (high $n$ to low $n$), beyond $\sin\theta_c=n_2/n_1$.

In layered or gradually changing air, $n\sin\theta$ is the same in every layer. Light curves toward the denser, slower air. That's why the setting Sun appears higher than it is, and why hot roads show mirages.

!fig pool | Light from a lamp on the pool floor escapes only through a circle. Beyond the critical angle it's reflected back.

### Thin lenses and curved mirrors

$$\frac1f=\frac1{d_o}+\frac1{d_i},\qquad m=-\frac{d_i}{d_o}$$

Converging $f>0$, diverging $f<0$. Real images have $d_i>0$. For a curved mirror $|f|=R/2$.

Know these positions for a converging lens: object at infinity, image at $f$; object at $2f$, image at $2f$ and the same size; object inside $f$, virtual, upright and magnified.

**Two lenses:** find the first image, then treat it as the object for the second. If it falls beyond the second lens, its object distance is **negative**. For thin lenses in contact, $\dfrac1f=\dfrac1{f_1}+\dfrac1{f_2}$.

### Lensmaker's equation

$$\frac1f=\left(\frac{n_{\text{lens}}}{n_{\text{medium}}}-1\right)\left(\frac1{R_1}-\frac1{R_2}\right)$$

A glass lens is weaker in water. If the surroundings have the **higher** index, a converging shape diverges. What matters is the surfaces and the material, not how much of the lens is used.

:::ex Two-lens system
Lens 1 ($f=10$ cm) and lens 2 ($f=20$ cm) are 35 cm apart. An object is 15 cm in front of lens 1.

Lens 1: $\dfrac1{d_i}=\dfrac1{10}-\dfrac1{15}$, so $d_i=30$ cm and $m_1=-2$.

That image is 5 cm in front of lens 2: $\dfrac1{d_i}=\dfrac1{20}-\dfrac15$, so $d_i=-6.7$ cm and $m_2=+1.33$.

The final image is virtual, 6.7 cm in front of lens 2, inverted, and 2.67 times the object's size.
:::

:::trap
Covering half of a lens does **not** remove half of the image. Every point of the object sends light through every part of the lens, so the whole image stays and gets dimmer.
:::

### Also worth knowing

- **Dispersion:** glass and water have a slightly higher index for violet than for red. A prism or raindrop bends violet most and red least. A thin prism of angle $A$ turns light by about $(n-1)A$.
- **The Sun isn't a point.** It's 0.0093 rad wide, so a lens makes an image of it with diameter $0.0093f$. To find how hot the spot gets, balance the power through the lens against $\sigma T^4$.
- **Inside a circular mirror** a ray meets the wall at the same angle every time, so each bounce moves it around by the same arc. A ray aimed at the centre comes straight back.
- **Moving mirrors:** if you and a mirror approach each other, your image comes toward you at twice the closing speed.
- **Rotating mirror and light travel time:** light takes $2L/c$ for a round trip. The mirror turns in that time, which is how Foucault measured the speed of light in a lab.
- **Magnifier:** an object just inside $f$ looks about $\dfrac{25\text{ cm}}f$ times larger than at a normal reading distance.

?mc d1 A
A person 1.80 m tall wants to see their whole body in a flat wall mirror. The shortest mirror that works is
a) 0.90 m
b) 1.80 m
c) 1.20 m
d) It depends on how far away they stand.
sol:
Rays from the feet and from the top of the head each reflect halfway to the eyes. The distance from the mirror doesn't matter.
?end

?mc d2 C
A glass lens ($n=1.50$) has a focal length of 20 cm in air. In water ($n=1.33$) its focal length is closest to
a) 15 cm
b) 27 cm
c) 78 cm
d) 20 cm
sol:
$f_w=f_a\,\dfrac{1.50-1}{1.50/1.33-1}=20\cdot\dfrac{0.50}{0.128}=78$ cm.
check: 20*0.5/(1.5/1.33-1) ~ 78.2
?end

?mc d2 D
An object moves from $3f$ to $2f$ from a converging lens. Its image moves
a) from $f$ to $2f$
b) from $2f$ to $3f$
c) from $2f$ to $1.5f$
d) from $1.5f$ to $2f$
sol:
At $3f$: $\dfrac1{d_i}=\dfrac1f-\dfrac1{3f}$, so $d_i=1.5f$. At $2f$ it's $2f$. Object and image always move in the same direction along the axis.
check: 1/(1-1/3) ~ 1.5
?end

?mc d1 B
A coin lies at the bottom of a 2.00 m deep pool ($n=1.33$). Seen from straight above, it appears to be at a depth of
a) 2.66 m
b) 1.50 m
c) 1.33 m
d) 2.00 m
sol:
$2.00/1.33=1.50$ m.
check: 2/1.33 ~ 1.50
?end

?mc d2 B
A light ray goes from glass into air and is bent away from the normal. Which is true of the ray in air, compared with glass?
a) Frequency higher, wavelength the same
b) Frequency the same, wavelength longer
c) Frequency the same, wavelength shorter
d) Speed the same, wavelength longer
sol:
The frequency is set by the source. The speed rises in air, so $\lambda=v/f$ rises.
?end

?fr d2
A small lamp is on the floor of a pool 2.0 m deep ($n=1.33$). From above, light leaves the surface only within a circle. Find its radius.
ans: 2.3 m
hint: The edge of the circle is at the critical angle.
sol:
$\sin\theta_c=1/1.33$, so $\theta_c=48.8^\circ$ and $r=2.0\tan48.8^\circ=\dfrac{2.0}{\sqrt{1.33^2-1}}=2.3$ m.
check: 2/sqrt(1.33**2-1) ~ 2.28
?end

?fr d3
An object and a screen are 100 cm apart. A converging lens between them gives a sharp image at two positions, 20 cm apart. Find the focal length. One image is taller than the object by the same factor that the other is shorter. Why?
ans: 24 cm
hint: Swapping $d_o$ and $d_i$ also satisfies the lens equation.
sol:
By symmetry the two positions are 40 cm and 60 cm from the object. $\dfrac1f=\dfrac1{40}+\dfrac1{60}$, so $f=24$ cm. In general, $f=\dfrac{D^2-s^2}{4D}$.

The two positions swap $d_o$ and $d_i$, so the magnifications are $60/40$ and $40/60$, reciprocals of each other. This method needs no measurement to the lens's centre, so it's used in labs.
check: (100**2-20**2)/400 ~ 24
?end

?fr d2
A glass slab ($n=1.50$) of thickness 4.0 cm is hit by a ray at 60° from the normal. Show that the ray leaves parallel to its original direction, and find the sideways shift.
ans: 2.05 cm
hint: Find the angle inside. The path inside has length $t/\cos\theta_2$.
sol:
The faces are parallel, so the angle inside is the same at both and the ray leaves at 60° again.

$\sin\theta_2=\sin60^\circ/1.50$ gives $\theta_2=35.3^\circ$. The shift is

$$s=\frac{t\sin(\theta_1-\theta_2)}{\cos\theta_2}=\frac{4.0\sin24.7^\circ}{\cos35.3^\circ}=2.05\text{ cm}$$
check: 4*sin(radians(60)-asin(sin(radians(60))/1.5))/cos(asin(sin(radians(60))/1.5)) ~ 2.05
?end

?mc d1 D
White light passes through a glass prism. Compared with red light, violet light is
a) bent less, because it has more energy
b) bent the same
c) bent less, because glass has a lower index for violet
d) bent more, because glass has a higher index for violet
sol:
The index of glass rises slightly toward shorter wavelengths.
?end

?mc d2 B
A lens of focal length 2.0 m forms an image of the Sun, which is 0.0093 rad wide in the sky. The image's diameter is about
a) 0.9 mm
b) 1.9 cm
c) 9.3 cm
d) 0
sol:
$0.0093(2.0)=0.019$ m. The image of the Sun is never a perfect point, which limits how hot a burning glass can make something.
check: 0.0093*2*100 ~ 1.86
?end

?mc d2 C
You walk toward a mirror at 1.5 m/s while a friend carries the mirror toward you at 1.0 m/s. Relative to you, your image approaches at
a) 2.5 m/s
b) 3.0 m/s
c) 5.0 m/s
d) 3.5 m/s
sol:
The distance to the mirror shrinks at 2.5 m/s, and the image is always twice that distance away.
check: 2*2.5 ~ 5
?end

=== w3
title: Interference, diffraction and polarisation
goal: Count path differences and phase flips correctly for slits, films and polarisers.
read: 14
---
### The one idea

Two coherent waves add up when their **total phase difference** is a whole number of cycles and cancel when it's a half-integer. Contributions come from

1. **Path difference**, measured in wavelengths **in that medium**: $\lambda_n=\lambda/n$.
2. **Reflection flips:** half a wavelength when the wave reflects from a medium of **higher** index.

### Slits and gratings

$d\sin\theta=m\lambda$ for bright fringes, for two slits or a grating. On a distant screen, fringes are $\lambda D/d$ apart. A grating has many slits, so its maxima are in the same places but much narrower and brighter.

A single slit of width $a$ has its first **dark** fringe at $\sin\theta=\lambda/a$. Narrower slit, wider pattern. This applies to electrons too.

If one slit lets through more light, the amplitudes $A_1\neq A_2$ can't cancel completely. The bright fringes are $(A_1+A_2)^2$ and the dark ones $(A_1-A_2)^2$.

### Thin films

Light reflects from the top and the bottom of the film. With the angle $\theta_t$ **inside** the film, the extra optical path is

$$\Delta=2n_{\text{film}}\,t\cos\theta_t$$

Count the flips at the two surfaces:

- **One flip** (soap film in air, oil on water): bright when $\Delta=(m+\tfrac12)\lambda$.
- **Zero or two flips** (a coating on glass with index in between): bright when $\Delta=m\lambda$.

Tilting the film lowers $\cos\theta_t$, so the bright colour moves toward **blue**. That's why soap bubbles and oil films change colour with angle.

!fig film | Reflection from a thin film. Each surface may or may not add half a wavelength.

:::ex Anti-reflection coating
Magnesium fluoride ($n=1.38$) on glass ($n=1.52$): both reflections flip, so they cancel when $2nt=\tfrac12\lambda$, or $t=\dfrac\lambda{4n}$. For 550 nm, $t=100$ nm. The thickness can be exactly right only for one wavelength, so coated lenses look faintly purple from the leftover red and blue.
:::

### Resolution

Light through an opening of diameter $D$ spreads by about $\theta\approx1.22\lambda/D$. Two points closer than that blur together. A bigger telescope sees finer detail even though its magnification may be the same.

### Polarisation

Light is transverse. A polariser passes the component along its axis, so the intensity is

$$I=I_0\cos^2\theta$$

**Unpolarised** light is first cut to exactly half. After a polariser, the light is polarised along **its** axis, and the original direction is forgotten.

In some crystals the two polarisations travel at different speeds, $n_1$ and $n_2$. After thickness $t$ they are out of step by $\dfrac{(n_1-n_2)t}\lambda$ wavelengths. Half a wavelength rotates the polarisation, which is how tape between polarisers makes colours.

:::trap
Use the wavelength in **vacuum** together with the index $n$, or the wavelength in the film alone. Never divide by $n$ twice.
:::

### Also worth knowing

- Put the whole double-slit set-up in water and the fringes move closer together, because the wavelength becomes $\lambda/n$.

?mc d1 D
In a double-slit experiment the slit separation is halved and the wavelength is doubled. The fringe spacing becomes
a) the same
b) twice as large
c) half as large
d) four times as large
sol:
Spacing is $\lambda D/d$, so $2\times2=4$.
?end

?mc d2 A
A vertical soap film drains until its top is far thinner than any visible wavelength. In reflected light the top looks
a) black
b) white
c) blue
d) red
sol:
The path difference is nearly zero, but one of the two reflections flips. The waves are half a cycle apart for **every** colour, so they all cancel.
?end

?mc d2 C
Unpolarised light of intensity $I_0$ passes three polarisers with axes at 0°, 45° and 90°. The light that gets through has intensity
a) 0
b) $I_0/4$
c) $I_0/8$
d) $I_0/16$
sol:
Half gets through the first, then $\cos^245^\circ=\tfrac12$ twice: $\tfrac12\cdot\tfrac12\cdot\tfrac12$. Take the middle one out and nothing gets through.
check: 0.5*cos(radians(45))**4 ~ 0.125
?end

?mc d2 B
A grating with 500 lines per millimetre is lit straight on with 600 nm light. The highest order that appears is
a) 2
b) 3
c) 4
d) 6
sol:
$d=2000$ nm and $m\le d/\lambda=3.3$, so $m=3$.
check: 2000/600 ~ 3.33
?end

?mc d2 B
Electrons pass through a narrow slit and form a pattern on a screen. The slit is made narrower. The central peak of the pattern
a) gets narrower
b) gets wider
c) stays the same width but dims
d) splits in two
sol:
The first minimum is at $\sin\theta=\lambda/a$. Confining the electrons more tightly spreads their directions more.
?end

?fr d2
Two speakers 3.0 m apart are driven in phase. You stand 4.0 m directly in front of one of them. What is the lowest frequency you hear as quiet? What is the lowest non-zero frequency that's loud? The speed of sound is 340 m/s.
ans: 170 Hz quiet; 340 Hz loud
hint: How far are you from the other speaker?
sol:
The distances are 4.0 m and 5.0 m, so the path difference is 1.0 m.

Quiet: $1.0=\tfrac12\lambda$, so $\lambda=2.0$ m and $f=170$ Hz. Loud: $1.0=\lambda$, so $f=340$ Hz. The cancellation isn't complete, since the nearer speaker is louder.
check: 340/(2*(hypot(3,4)-4)) ~ 170
?end

?fr d2
Two flat glass plates 10 cm long touch at one end and are held apart by a hair at the other. In 589 nm light from above, dark fringes are 0.50 mm apart. Find the hair's thickness. Is the fringe at the line of contact bright or dark?
ans: 59 µm; dark
hint: Moving one fringe along changes the air gap by half a wavelength.
sol:
Between neighbouring dark fringes the gap grows by $\lambda/2$. There are $100/0.50=200$ fringes, so the hair is $200\cdot\dfrac{589}2$ nm $=59$ µm.

At the line of contact the gap is zero. One reflection flips (air to glass) and the other doesn't (glass to air), so it's dark.
check: 200*589e-9/2*1e6 ~ 58.9
?end

?fr d2
A car's headlights are 1.5 m apart. At night your pupil is 4.0 mm wide. Roughly how far away can you still see two lights rather than one? Use 550 nm.
ans: about 9 km
hint: Set the angle between the lights equal to 1.22 λ/D.
sol:
$\theta=\dfrac{1.22(550\times10^{-9})}{4.0\times10^{-3}}=1.7\times10^{-4}$ rad, and $L=1.5/\theta=8.9$ km. In practice the eye's imperfections and the air make it shorter.
check: 1.5/(1.22*550e-9/4e-3)/1e3 ~ 8.94
?end
