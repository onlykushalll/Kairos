export interface ScienceFact {
  category: "Physics" | "Chemistry" | "Mathematics";
  text: string;
}

export const localScienceFacts: ScienceFact[] = [
  {
    category: "Physics",
    text: "SI base units are arbitrarily defined standards of measurement for length, mass, time, electric current, thermodynamic temperature, amount of substance, and luminous intensity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Supplementary units of SI system are radian for plane angle and steradian for solid angle, both of which are dimensionless quantities."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The dimension of a physical quantity represents the powers to which the base quantities are raised to represent that quantity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The principle of homogeneity of dimensions states that a physical equation is dimensionally correct if dimensions of all terms are same."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Dimensional analysis cannot determine dimensionless proportionality constants in physical equations, which must be found experimentally or theoretically."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Two physical quantities having different dimensions cannot be added, subtracted, or equated to each other in any valid physical equation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A dimensionally correct equation may not be physically correct, but a dimensionally incorrect equation is always physically incorrect."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Light year, parsec, and astronomical unit are units of length used to measure large astronomical distances in space."
  } as ScienceFact,
  {
    category: "Physics",
    text: "One astronomical unit is the average distance between the center of the Earth and the center of the Sun."
  } as ScienceFact,
  {
    category: "Physics",
    text: "One parsec is the distance at which an arc of one astronomical unit subtends an angle of one arcsecond."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Least count is the smallest value of a physical quantity that can be measured accurately with a given measuring instrument."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Systematic errors are reproducible inaccuracies that occur consistently in the same direction due to calibration issues or faulty experimental setups."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Random errors occur irregularly and unpredictably due to random fluctuations in experimental conditions or personal bias of the observer."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Random errors can be minimized by taking a large number of independent observations and calculating their arithmetic mean."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Absolute error is the magnitude of the difference between the true value and the individual measured value of a quantity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Relative error is defined as the ratio of the mean absolute error to the mean value of the quantity being measured."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Percentage error is the relative error of a measurement expressed in terms of percentage by multiplying it by one hundred."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When two physical quantities are added or subtracted, the absolute error in the final result is the sum of absolute errors."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When two physical quantities are multiplied or divided, the relative error in the final result is the sum of relative errors."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The relative error in a physical quantity raised to power k is k times the relative error in that individual quantity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "All non-zero digits in a measured value are always considered significant according to standard scientific notation rules."
  } as ScienceFact,
  {
    category: "Physics",
    text: "All zeros occurring between two non-zero digits in a measurement are always significant, regardless of decimal point position."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Leading zeros before the first non-zero digit are never significant as they serve only to indicate decimal point position."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Trailing zeros in a number without a decimal point are generally not significant unless they come from a direct measurement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Trailing zeros in a number with a decimal point are always significant because they indicate the precision of measurement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In multiplication or division, the final result must retain only as many significant figures as the least precise component."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In addition or subtraction, the final result must retain only as many decimal places as the term with fewest decimal places."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The number of significant figures in a measurement is independent of the system of units chosen to express it."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Vernier constant is the difference between the value of one main scale division and one vernier scale division of calipers."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The least count of a vernier caliper is main scale division value divided by total number of vernier divisions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Zero error in vernier calipers occurs when the zero mark of vernier scale does not coincide with main scale zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Positive zero error in vernier calipers is subtracted from the observed reading to obtain the correct final measurement value."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Negative zero error in vernier calipers is added to the observed reading to obtain the correct final measurement value."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Pitch of a screw gauge is the distance moved by the spindle per complete rotation of the circular scale head."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The least count of a screw gauge is calculated as the pitch divided by total number of circular divisions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Backlash error in screw gauges is caused by wear and tear in the threads, causing loose motion when rotated."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Dimensional formula of gravitational constant G is M raised to minus one, L cubed, and T raised to minus two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Dimensional formula of Planck constant h is M, L squared, and T raised to power minus one, matching angular momentum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The quantities speed of light, permeability of free space, and permittivity of free space are related via electromagnetic wave equation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Coefficient of viscosity has the dimensional formula M, L raised to minus one, and T raised to minus one."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Torque and work have the same dimensional formula, which is M, L squared, and T raised to minus two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Surface tension and spring constant have the same dimensional formula, which is M and T raised to minus two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Stress, pressure, and Young's modulus share the same dimensional formula of M, L minus one, and T minus two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Angular velocity, frequency, and velocity gradient all share the same dimensions of T raised to the power minus one."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Refractive index, relative permittivity, and relative permeability are dimensionless physical constants having no units of measurement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The dimension of impulse is same as that of linear momentum, which is M, L, and T minus one."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Boltzmann constant and entropy share the same dimensional formula, which is M, L squared, T minus two, Kelvin minus one."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Specific heat capacity has dimensions of L squared, T minus two, and Kelvin minus one, containing no mass dimension."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Latent heat has dimensions of L squared and T minus two, representing energy per unit mass without temperature dependence."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermal conductivity has dimensions of M, L, T raised to minus three, and Kelvin raised to minus one."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Parallax angle is the apparent shift in position of an object against a distant background when viewed from two locations."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Chronometer is a highly accurate timekeeping device used to determine longitude at sea by keeping precise Greenwich Mean Time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Atomic standard of time is based on periodic vibrations produced in cesium-133 atom, defining one second precisely."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Atomic standard of mass is defined in terms of unified atomic mass unit, equal to one-twelfth mass of carbon-12."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Permittivity of free space epsilon-zero has dimensional formula M minus one, L minus three, T fourth, and A squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Displacement is a vector quantity representing the shortest straight-line distance between the initial and final positions of a particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The magnitude of displacement is always less than or equal to the total distance covered by the moving particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Speed is a scalar quantity representing rate of distance covered, while velocity is a vector representing rate of displacement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Average speed is total distance divided by total time, whereas average velocity is total displacement divided by total time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Instantaneous velocity is the derivative of position vector with respect to time, representing velocity at a specific moment."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration is a vector quantity defined as the rate of change of velocity with respect to time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For uniformly accelerated motion in a straight line, distance traveled in the nth second is u plus a/2 times 2n-1."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The slope of a position-time graph of a moving particle represents the instantaneous velocity of that particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The slope of a velocity-time graph of a moving particle represents the instantaneous acceleration of that particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The area under a velocity-time graph for a given time interval represents the displacement of the particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The area under an acceleration-time graph for a given time interval represents the net change in velocity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A body can have zero velocity at an instant while possessing non-zero acceleration, like a ball at its peak height."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a body moves with constant speed, its acceleration may still be non-zero if the direction of motion changes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Relative velocity of body A with respect to B is obtained by subtracting the velocity of B from velocity of A."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a projectile, the horizontal component of velocity remains constant throughout the motion in the absence of air resistance."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The vertical component of velocity of a projectile is zero at the highest point of its parabolic trajectory."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time of flight of a projectile is twice the time taken to reach the maximum height of trajectory."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The trajectory of a projectile fired in a uniform gravitational field is parabolic, neglecting air resistance and Earth curvature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a given velocity, horizontal range of a projectile is maximum when the angle of projection is forty-five degrees."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The horizontal range of a projectile is same for two angles of projection that are complementary to each other."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Maximum height reached by a projectile is proportional to the square of its initial velocity and sine squared angle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "At the highest point of projectile motion, the angle between velocity and acceleration vectors is exactly ninety degrees."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A vector is a mathematical quantity that possesses both magnitude and direction, and obeys laws of vector addition."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A unit vector has a magnitude of one and points in a specific direction, used to specify directions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The resultant of two vectors is maximum when they are parallel and minimum when they are antiparallel to each other."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Vector addition is commutative and associative, meaning the order of adding vectors does not affect their resultant vector."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The scalar product of two mutually perpendicular non-zero vectors is always zero, representing their orthogonal relation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The vector product of two parallel or antiparallel non-zero vectors is always a null or zero vector."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The direction of vector product is perpendicular to the plane containing the two vectors, determined by right-hand rule."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In uniform circular motion, the speed of the particle remains constant but its velocity changes continuously due to direction."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Centripetal acceleration in uniform circular motion always points radially inward toward the center of the circular path."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The magnitude of centripetal acceleration is equal to velocity squared divided by the radius of circular path."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Angular velocity is the rate of change of angular displacement, measured in units of radians per second."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Linear velocity is related to angular velocity by the vector product of angular velocity and position vector."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In non-uniform circular motion, the particle experiences both radial centripetal acceleration and tangential acceleration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Tangential acceleration in non-uniform circular motion is responsible for changing the speed of the moving particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The net acceleration of a particle in non-uniform circular motion is the vector sum of centripetal and tangential accelerations."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Position vector of a particle specifies its unique location relative to a chosen coordinate origin in space."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Displacement vector is independent of the choice of origin, unlike the position vectors of individual points."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Resolving a vector means splitting it into mutually perpendicular components along the coordinate axes of reference."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Lami's theorem states that for three coplanar concurrent forces in equilibrium, each force is proportional to sine of opposite angle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A null vector has zero magnitude and arbitrary direction, representing the subtraction of a vector from itself."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Average acceleration is defined as the total change in velocity vector divided by the total elapsed time interval."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For uniformly accelerated motion, the velocity-time graph is a straight line with slope equal to constant acceleration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In two dimensions, motion along perpendicular directions can be analyzed independently of each other using scalar equations."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The velocity of a projectile at any point is the vector sum of its horizontal and vertical velocity components."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a projectile is fired horizontally from a height, its time of flight depends only on initial height, not speed."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Speed of a projectile is minimum at the highest point of its trajectory and maximum at launching point."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Relative velocity of rain with respect to a moving man determines the angle at which he must hold umbrella."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A swimmer must swim at an angle upstream to cross a river along the shortest possible straight-line path."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time taken to cross a river is minimum when the swimmer heads perpendicular to the river current flow."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Angular acceleration is a vector quantity representing the rate of change of angular velocity with respect to time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Time of flight of a projectile is directly proportional to its initial vertical velocity component."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Horizontal range of a projectile is directly proportional to the product of horizontal and vertical initial velocity components."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a particle in uniform circular motion, the average velocity over one complete rotation is always zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Centripetal acceleration is always perpendicular to velocity vector, meaning it does no work on the circular moving particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Radial acceleration changes direction of velocity, whereas tangential acceleration changes only the magnitude of velocity of particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Scalar quantities possess only magnitude, whereas vector quantities possess both magnitude and direction and obey vector algebra."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The dot product of a vector with itself is equal to the square of its magnitude."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The cross product of a vector with itself is always a zero vector due to zero angle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Newton's first law of motion states that a body remains at rest or uniform motion unless compelled by external force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Inertia is the inherent property of a body by virtue of which it resists any change in state."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Newton's second law of motion states that the rate of change of linear momentum is proportional to applied force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Linear momentum is a vector quantity defined as the product of mass and velocity of a body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "One Newton is the force that produces an acceleration of one meter per second squared on one kilogram mass."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Newton's third law of motion states that for every action, there is an equal and opposite reaction."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Action and reaction forces act on two different bodies, meaning they can never cancel each other."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The law of conservation of linear momentum states that total momentum remains constant if net external force is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Rocket propulsion is based on variable mass system and conservation of momentum as hot gases eject backward."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thrust on a rocket is equal to the product of relative velocity of exhaust gases and rate of fuel consumption."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Apparent weight of a person in a lift moving upward with acceleration a is m times g plus a."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Apparent weight of a person in a lift moving downward with acceleration a is m times g minus a."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a lift falls freely under gravity, the apparent weight of a person inside becomes zero, called weightlessness."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Impulse is a vector quantity equal to the product of a large force and the short time it acts."
  } as ScienceFact,
  {
    category: "Physics",
    text: "According to impulse-momentum theorem, impulse is equal to the net change in linear momentum of the body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Friction is an opposing force that comes into play at contact surface when one body moves or tries to move."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Static friction is a self-adjusting force that matches the applied external force up to a certain maximum limit."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Limiting friction is the maximum static friction force that acts just before a body begins to slide."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic friction is the constant opposing force that acts when there is relative motion between the contact surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic friction is always slightly less than the maximum limiting static friction for any given pair of surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Normal reaction is the perpendicular contact force exerted by a surface on a body resting or moving on it."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The coefficient of static friction depends on the nature and materials of the two surfaces in contact."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The force of friction is independent of the apparent area of contact between two sliding surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Angle of friction is the angle between the normal reaction and the resultant of limiting friction and normal reaction."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Angle of repose is the minimum angle of inclination of a plane at which a body starts sliding down."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The tangent of the angle of repose is equal to the coefficient of static friction between surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Rolling friction is much smaller than sliding friction, which is why ball bearings are used to reduce wear."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Lubricants reduce friction by introducing a thin layer of fluid between the moving solid surfaces in contact."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Centripetal force is not a new type of force, but a label for any force that causes circular motion."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a vehicle on a flat circular road, the maximum safe speed depends only on friction coefficient and radius."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Banking of roads reduces reliance on friction by tilting the road surface to provide centripetal force from normal reaction."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The optimum speed of a vehicle on a banked road without any friction is square root of r g tan-theta."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A cyclist bends inward while taking a turn to align the resultant ground force with center of gravity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Inertial frames of reference are those in which Newton's first law of motion holds true without pseudo forces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Non-inertial frames of reference are accelerating frames where Newton's laws are applied by introducing a pseudo force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Pseudo force is an imaginary force equal to mass of body times acceleration of frame, acting in opposite direction."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Tension in a massless string remains uniform throughout its length unless it passes over a massive pulley."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a string is cut, tension at the cut point drops to zero instantaneously."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In Atwood's machine, acceleration of masses is difference of masses divided by sum of masses, multiplied by g."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Recoil velocity of a gun is opposite in direction and inversely proportional to the ratio of gun mass to bullet."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Horse-cart problem illustrates that the cart moves forward because the horse pushes the ground backward, receiving forward reaction."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Net force on a body is zero if it is moving with constant velocity, even if multiple forces act."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Shock absorbers in vehicles reduce impulse by increasing the duration over which the impact force acts on passengers."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Free body diagram shows all external forces acting on a body, treating the body as a point mass."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Concurrent forces are forces whose lines of action intersect at a single common point in space."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A body sliding down a rough inclined plane has acceleration equal to g times sine-theta minus mu-k cosine-theta."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Maximum tension a string can withstand without breaking is called its breaking strength, determined by material."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a rope is pulled from both ends with force F, the tension in the rope is equal to F."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Static friction coefficient is always greater than or equal to the kinetic friction coefficient for the same surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The direction of kinetic friction is always opposite to the direction of relative motion between the contact surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Inertia of motion is the resistance of a body to change its speed or direction of motion."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Centrifugal force is a pseudo force experienced by an observer inside a rotating non-inertial frame of reference."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Inertia of direction prevents a body from changing its direction of motion unless acted upon by external force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Linear momentum is a frame-dependent quantity because velocity depends on the chosen frame of reference."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Coefficient of kinetic friction is ratio of kinetic friction force to the normal force between surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A body is in translational equilibrium if the vector sum of all external forces acting on it is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Safe speed on banked road with friction ranges between minimum and maximum limits determined by friction coefficient."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a block on a horizontal table, the normal force is equal to its weight if no vertical forces act."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The acceleration of a body is always in the direction of the net external force acting on it."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Inertial mass is a measure of resistance of a body to acceleration when a force is applied."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work is a scalar quantity defined as the dot product of force and displacement vectors."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work done is positive if the angle between force and displacement is acute, and negative if obtuse."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work done by a force is zero if force and displacement are perpendicular to each other."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic energy is the energy possessed by a body by virtue of its state of motion."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Potential energy is the energy stored in a system due to configuration or position of its parts."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work-energy theorem states that work done by all forces equals the change in kinetic energy of body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Conservative forces are those for which work done along a closed path is always equal to zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work done by a conservative force depends only on initial and final positions, independent of path taken."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Non-conservative forces are those for which work done depends on the actual path taken by the body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational force, electrostatic force, and spring force are examples of conservative forces in physics."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Frictional force, viscous drag, and air resistance are examples of non-conservative forces that dissipate mechanical energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Potential energy is defined only for conservative forces, represented as negative work done by conservative force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Total mechanical energy of a system remains conserved if only conservative forces do work on the system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Power is a scalar quantity defined as the rate at which work is done by a force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Instantaneous power is the dot product of force vector and instantaneous velocity vector of the body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "SI unit of power is Watt, which is equal to one Joule of work done per second."
  } as ScienceFact,
  {
    category: "Physics",
    text: "One horsepower is a practical unit of power equal to exactly seven hundred forty-six Watts."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Elastic potential energy of a stretched spring is equal to half times spring constant times displacement squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Spring force is a restoring force proportional to displacement and directed opposite to direction of displacement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an elastic collision, both total linear momentum and total kinetic energy of the system are conserved."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an inelastic collision, total linear momentum is conserved but total kinetic energy of system is not conserved."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a perfectly inelastic collision, the colliding bodies stick together and move with a common final velocity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Coefficient of restitution is the ratio of relative velocity of separation to relative velocity of approach."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Coefficient of restitution is one for elastic collisions, zero for perfectly inelastic, and between zero and one otherwise."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a head-on elastic collision of two equal masses, their velocities are completely interchanged after collision."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Under stable equilibrium, the potential energy of a system is minimum, and force is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Under unstable equilibrium, the potential energy of a system is maximum, and force is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Under neutral equilibrium, the potential energy of a system is constant, and force is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Slope of a potential energy curve is negative of the force acting on the particle at that position."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a body moving in a vertical circle, the minimum velocity at lowest point for full loop is root five g r."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a body in a vertical circle, minimum velocity at the highest point to prevent slack string is root g r."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Tension in the string of a vertical circle is maximum at the lowest point and minimum at highest point."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kilowatt-hour is a commercial unit of energy, equivalent to three point six times ten power six Joules."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational potential energy near Earth surface is m g h, assuming potential energy at ground is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work done by a variable force is calculated by integrating the force over the displacement interval."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Area under a force-displacement graph represents the total work done by the force on the object."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Linear momentum p is related to kinetic energy K by the relation p equals square root of two m K."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If linear momentum of a body is doubled, its kinetic energy becomes four times its original value."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Internal forces of a system cannot change the total linear momentum of the system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Collision duration is usually very short, so external forces like gravity can be neglected during the impact."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a two-dimensional elastic collision, equations of conservation of momentum are written along two perpendicular axes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic energy is always positive, whereas potential energy can be positive, negative, or zero depending on reference."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a body slides down a friction-free incline, potential energy at top converts completely to kinetic energy at bottom."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The work done by friction is usually negative as it opposes relative displacement of contact surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Conservative force is equal to negative gradient of potential energy with respect to position."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a system of two colliding particles, total energy is always conserved regardless of collision type."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Mechanical energy of a falling body is constant at all points in the absence of air resistance."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Power delivered to a body is average work done over time or instantaneous force dot velocity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Potential energy of a spring is zero when it is at its natural unstretched length."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work done by centripetal force is zero because it is always perpendicular to instantaneous displacement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an oblique collision, the velocities of colliding bodies are not along the same line before and after."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Loss of kinetic energy in perfectly inelastic collision is maximum compared to other inelastic collisions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Restoring force of a spring is conservative because work done in a round trip is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A light body and a heavy body having same momentum will have different kinetic energies, light body having more."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A light body and a heavy body having same kinetic energy will have different momentum, heavy body having more."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Center of mass of a system is a unique point where the entire mass of system is assumed concentrated."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Position vector of center of mass is sum of mass times position divided by total mass of system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The center of mass of a symmetric body of uniform density lies at its geometric center."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Center of mass shifts toward the heavier particle in a system of particles."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Center of mass of a system of particles moves as if all mass and external forces act there."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Internal forces of a system can never change the motion of the center of mass of system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A rigid body is an ideal body whose constituent particles remain at fixed distances from each other."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Translational motion of a rigid body means all its particles move with same velocity at any instant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Rotational motion of a rigid body means all its particles move in circles about a fixed axis."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Torque is a vector quantity representing the rotational effect of a force, equal to r cross F."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Angular momentum is the rotational analogue of linear momentum, defined as r cross p."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Torque is equal to the rate of change of angular momentum of a particle or system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The law of conservation of angular momentum states that angular momentum is constant if net external torque is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A rigid body is in mechanical equilibrium if both net external force and net external torque are zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Translational equilibrium requires zero net force, while rotational equilibrium requires zero net torque about any point."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A couple consists of two equal and opposite forces acting along parallel but different lines of action."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The torque of a couple is independent of the choice of origin or reference point."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia is the measure of rotational inertia of a body about a given axis."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia depends on mass, distribution of mass about axis, and orientation of rotation axis."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Radius of gyration is the distance from rotation axis where entire mass can be concentrated for same moment."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The theorem of perpendicular axes states that moment of inertia about z-axis equals sum of x and y axes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The perpendicular axes theorem is applicable only to planar laminar bodies, not three-dimensional objects."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The theorem of parallel axes states that moment of inertia equals center of mass inertia plus M d squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Parallel axes theorem is applicable to rigid bodies of any shape in three dimensions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia of a thin uniform ring of mass M and radius R about central axis is M R squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia of a uniform circular disc about its central axis is half M R squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia of a thin uniform rod of length L about central perpendicular axis is M L squared over twelve."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia of a solid cylinder of radius R about its longitudinal axis is half M R squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia of a thin hollow cylinder about its central axis is M R squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia of a solid sphere of mass M and radius R about its diameter is two-fifths M R squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia of a thin spherical shell about its diameter is two-thirds M R squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work done in rotational motion is equal to the integral of torque with respect to angular displacement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic energy of rotation of a rigid body is equal to half times moment of inertia times angular velocity squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Rotational power is equal to the product of torque and angular velocity about the axis of rotation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Rolling motion is a combination of translation of center of mass and rotation about center of mass."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a body rolling without slipping, the velocity of the point of contact with the ground is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The total kinetic energy of a rolling body is sum of translational and rotational kinetic energies."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration of a body rolling down a rough inclined plane is g sine-theta divided by one plus K-squared over R-squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The friction force on a body rolling without slipping does no work because contact point is temporarily at rest."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A cylinder, disc, sphere, and ring released from top of incline will reach bottom at different times due to inertia."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A solid sphere rolls down an inclined plane faster than a hollow sphere of same mass and radius."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A solid cylinder rolls down an inclined plane faster than a thin ring of same mass and radius."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Angular impulse is equal to the product of torque and time, representing change in angular momentum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a diver folds her body, her moment of inertia decreases, causing her angular velocity to increase."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a rotating ice skater pulls his arms in, his angular speed increases to conserve angular momentum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Direction of angular velocity vector is along the axis of rotation, determined by right-hand grip rule."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A fly wheel is used in engines to store rotational energy and smooth out fluctuations in speed."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Torque can be defined as the moment of force, and angular momentum as the moment of linear momentum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Under pure rolling on flat surface, the center of mass velocity is equal to radius times angular velocity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The radius of gyration of a solid sphere about its diameter is root two-fifths of its radius."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The radius of gyration of a circular disc about its diameter is half of its radius."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Angular acceleration alpha is related to torque tau and moment of inertia I by relation tau equals I alpha."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Moment of inertia is a tensor quantity, having different values about different axes of rotation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic energy of rolling disc is three-fourths of mass times velocity of center of mass squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic energy of rolling solid sphere is seven-tenths of mass times velocity of center of mass squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Center of mass of a hollow cone of height h lies at h/3 from its base."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Center of mass of a solid hemisphere of radius R lies at three-eighths R from center."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Center of mass of a hollow hemisphere of radius R lies at half R from center."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Center of mass of a solid cone of height h lies at h/4 from its base."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Torque is zero if force vector and position vector are parallel or antiparallel to each other."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kepler's first law states that planets move in elliptical orbits with the Sun at one of the foci."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kepler's second law states that the line joining planet to Sun sweeps equal areas in equal intervals of time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kepler's second law is a direct consequence of the conservation of angular momentum of the planet."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kepler's third law states that square of orbital period of planet is proportional to cube of semi-major axis."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Newton's law of gravitation states that gravitational force between two point masses is inversely proportional to distance squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Universal gravitational constant G has a value of six point six seven times ten power minus eleven units."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational force is a conservative, central, and long-range force that operates between all massive bodies in universe."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational force acts along the line joining the centers of the two interacting mass bodies."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration due to gravity at Earth surface is approximately nine point eight meters per second squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration due to gravity decreases with height above Earth surface according to inverse square relation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration due to gravity decreases with depth below Earth surface, becoming zero at center of Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration due to gravity at depth d is g times one minus d over radius of Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration due to gravity at height h is approximately g times one minus two h over R-Earth if h is small."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Earth's rotation reduces apparent acceleration due to gravity, with maximum reduction at equator and zero reduction at poles."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational field intensity at a point is the gravitational force experienced by a unit mass at that point."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational field inside a uniform hollow spherical shell is zero at all interior points."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational field outside a uniform spherical shell is same as if all mass is concentrated at center."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational potential is the work done in bringing a unit mass from infinity to a point in field."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational potential energy of a two-mass system is negative G M m divided by distance between them."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Escape velocity is the minimum speed required for a body to escape gravitational influence of a massive body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Escape velocity from Earth surface is approximately eleven point two kilometers per second."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Escape velocity is independent of the mass of the projectile and the angle of projection."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Orbital velocity is the velocity required for a satellite to remain in a stable circular orbit around Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Orbital velocity of a satellite close to Earth surface is approximately seven point nine kilometers per second."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Time period of a satellite orbiting close to Earth surface is approximately eighty-four minutes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Geostationary satellite orbits Earth in equatorial plane with a period of twenty-four hours, appearing stationary."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Geostationary satellites must orbit at an altitude of approximately thirty-six thousand kilometers above Earth surface."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Polar satellites orbit Earth in north-south direction at low altitudes, useful for weather monitoring and remote sensing."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Total energy of an orbiting satellite is negative, representing a bound state within the gravitational field."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic energy of an orbiting satellite is half of its magnitude of gravitational potential energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Potential energy of an orbiting satellite is negative twice its kinetic energy value."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Binding energy of a satellite is the energy required to escape orbit, equal to magnitude of total energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Weightlessness in a satellite is because the satellite and observer are in free fall toward Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational potential at the surface of a solid sphere of mass M and radius R is negative G M over R."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational potential at center of solid sphere is one point five times potential at its surface."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational force is independent of presence of other bodies or intervening medium between two masses."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Tidal waves in oceans are primarily caused by the differential gravitational pull of Moon and Sun on Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Inertial mass is measured using Newton's second law, while gravitational mass is measured using Newton's law of gravitation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The principle of equivalence states that inertial mass and gravitational mass are equal for any given body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Height of geostationary satellite is calculated using Kepler's third law with orbital period set to one sidereal day."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A satellite orbiting very close to Earth has orbital speed equal to escape speed divided by root two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The path of a satellite depends on its projection speed, ranging from circular to parabolic and hyperbolic."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If the speed of satellite exceeds escape velocity, it will escape into space along a hyperbolic trajectory."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If the speed of satellite is equal to escape velocity, it escapes along a parabolic trajectory."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If orbit of satellite is elliptical, its speed is maximum at perigee and minimum at apogee."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The areal velocity of a planet remains constant because gravitational force is a central force exerting zero torque."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational field strength of Earth is maximum at the poles and minimum at the equator."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration due to gravity on the Moon is about one-sixth of that on Earth surface."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Escape velocity on the Moon is low, which is why it cannot retain an atmosphere."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Black hole is an object with gravitational field so strong that escape velocity exceeds speed of light."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational potential is always negative or zero, reaching its maximum value of zero at infinite distance."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Total mechanical energy of a satellite is negative of its kinetic energy or half of potential energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a planet orbiting the Sun, the ratio of area swept to time taken is a constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Weight of a body is the gravitational force exerted on it by the Earth or celestial body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gravitational force between two small spheres is extremely weak compared to electrostatic forces between charges."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Stress is defined as the restoring force per unit area developed inside a deformed body, having the SI unit of Newton per square meter."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Hooke's law states that within the elastic limit, the stress developed in a body is directly proportional to the strain produced."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Longitudinal stress causes a change in length, whereas shearing stress causes a change in the shape of the body without changing volume."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Young's modulus is the ratio of longitudinal stress to longitudinal strain and is applicable only for solid materials."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Bulk modulus measures a material's resistance to uniform compression, defined as the ratio of hydraulic stress to volumetric strain."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Shear modulus, or modulus of rigidity, is defined as the ratio of shearing stress to shearing strain in a solid."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Poisson's ratio is the ratio of lateral strain to longitudinal strain and is a dimensionless quantity with no units."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The theoretical value of Poisson's ratio lies between minus one and zero point five, while practical values lie between zero and zero point five."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Ductile materials undergo large plastic deformation before fracture, making them suitable for drawing into thin wires."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Brittle materials break immediately after crossing the elastic limit, showing very little or no plastic deformation before fracturing."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Elastomers are materials like rubber that can be stretched to cause large strains but do not obey Hooke's law."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Steel is more elastic than rubber because steel requires a much larger restoring force for the same amount of strain."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The area under the stress-strain curve up to the elastic limit represents the elastic energy density stored in the material."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Elastic potential energy per unit volume of a stretched wire is given by half multiplied by stress multiplied by strain."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Elastic hysteresis is the delay in the response of a material to changes in the deforming force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The work done in stretching a wire is stored as elastic potential energy due to interatomic attractive forces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Copper and bronze are used in making spring balances because of their low elastic after-effect compared to other metals."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Shear strain is measured by the angle of twist or displacement of layers parallel to the shearing force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Compressive stress is the restoring force per unit area when a body is compressed along its length."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Modulus of rigidity for liquids is zero because liquids cannot sustain a shearing force under static conditions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Breaking stress of a wire depends only on the material and is independent of the length or cross-sectional area."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When temperature increases, the intermolecular distance increases, which generally leads to a decrease in the elastic moduli of solids."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Girders used in bridges have an I-shape cross-section to minimize buckling while maintaining strength and reducing weight."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Yield point is the stress level beyond which a material exhibits permanent deformation even if the load is removed."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Ultimate tensile strength is the maximum stress that a material can withstand before necking and eventual fracture occur."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Strain energy is the energy stored in a body due to deformation, equal to the work done by the deforming force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of shearing stress to shearing strain defines the rigidity modulus, which characterizes the stiffness of a solid."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Quartz and phosphor bronze fibers are used for suspension in moving coil galvanometers due to negligible elastic after-effect."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A wire stretched beyond its elastic limit does not return to its original length, retaining a permanent set."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The reciprocal of bulk modulus is called compressibility, representing the fractional change in volume per unit change in pressure."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Under hydrostatic pressure, a body experiences uniform volume change without any change in its geometrical shape."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Plasticity is the property of a material by virtue of which it retains its deformed state after removing the load."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a perfectly rigid body, Young's modulus is infinite because it cannot be deformed under any finite stress."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The breaking load of a wire is directly proportional to the square of its radius, assuming constant material properties."
  } as ScienceFact,
  {
    category: "Physics",
    text: "An increase in pressure increases the Young's modulus of a solid due to decrease in interatomic separation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Long-term cyclic stress leads to elastic fatigue, causing materials to break under loads smaller than their ultimate tensile strength."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Annealing increases the ductility of a metal by relieving internal stresses, whereas hammering or rolling increases its hardness."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The value of Young's modulus is independent of the dimensions of the wire and depends solely on its material."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Hooke's law is valid only in the linear region of the stress-strain curve, which ends at the proportional limit."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of longitudinal strain to lateral strain is the reciprocal of Poisson's ratio, which is a constant for a material."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Stress is a tensor quantity because it has different values in different directions for a given plane."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Elasticity is the property of a body to regain its original shape and size after the removal of deforming forces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The work done in stretching a wire of length L and tension T by dl is half multiplied by tension times extension."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Modulus of elasticity depends on the nature of the material and temperature, but is independent of stress and strain."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In solids, the interatomic potential energy curve is asymmetric, which explains thermal expansion and elastic behavior under external loads."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The bulk modulus of a perfectly rigid body is infinite because its volume cannot change under any pressure."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a spring is stretched, its shape changes and the deformation is governed by the modulus of rigidity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The restoring force in a stretched wire arises from the attractive electromagnetic forces between neighboring atoms or molecules."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Safety factor is the ratio of the yield stress of a material to the working stress allowed in engineering designs."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a wire is loaded, its temperature increases slightly due to work done against internal friction and molecular resistance."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The maximum load that a bridge can support depends on the elastic properties of the pillars and the girders."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Shear stress is tangent to the surface of the body, whereas tensile stress is normal to the surface."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The strain produced in a body is dimensionless and has no units because it is a ratio of similar physical quantities."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Copper wires are more ductile than iron wires, making them easier to draw into thin cables for electrical connections."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Volumetric strain is defined as the change in volume per unit original volume of the deformed body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The elastic limit is the maximum stress a material can withstand without undergoing permanent plastic deformation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a material, Young's modulus is always greater than the modulus of rigidity, typically about three times larger."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Cast iron is a brittle material because it exhibits very little strain between its elastic limit and fracture point."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The slope of the linear part of the stress-strain curve gives the value of the elastic modulus of the material."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a stretched wire, longitudinal strain is accompanied by a corresponding lateral contraction due to conservation of volume."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The compressibility of liquids is much smaller than that of gases but is significantly larger than that of solids."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Elastic after-effect is the temporary delay in regaining the original configuration after the deforming force is completely removed."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Mild steel has a distinct yield point, whereas high-tensile steel does not show a well-defined yield point on the curve."
  } as ScienceFact,
  {
    category: "Physics",
    text: "An increase in impurities generally decreases the elasticity of metals, making them more brittle or less resilient."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In mechanical systems, springs are made of steel rather than copper because steel has a higher modulus of elasticity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The elastic energy stored in a body per unit volume is proportional to the square of the applied strain."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Rubber exhibits a large elastic range but is considered less elastic than steel due to its low Young's modulus."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a cylinder is twisted, the shear strain varies linearly from zero at the axis to maximum at the outer surface."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Pascal's law states that pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Hydraulic lift operates on Pascal's law, where a small force on a small piston produces a large force on a large piston."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The pressure exerted by a liquid column of height h is equal to the product of height, density, and acceleration due to gravity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Atmospheric pressure decreases with altitude because the density and column height of air above decreases non-linearly."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Archimedes' principle states that a body immersed in a fluid experiences an upward buoyant force equal to the weight of displaced fluid."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The buoyant force acts through the center of gravity of the displaced fluid, which is known as the center of buoyancy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A body floats in a liquid if its density is less than or equal to the density of the liquid."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Viscosity is the property of a fluid by virtue of which it opposes relative motion between its adjacent layers."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Coefficient of viscosity is the tangential force per unit area required to maintain a unit velocity gradient between two parallel layers."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Stokes' law states that the viscous drag force on a spherical body of radius r moving through a fluid is six pi eta r v."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Terminal velocity is the constant maximum velocity attained by a body falling through a viscous fluid when net force becomes zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Terminal velocity of a falling sphere is directly proportional to the square of its radius and inversely proportional to fluid viscosity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Streamline flow is a flow in which every particle of the fluid follows the exact path of the preceding particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Turbulent flow is a chaotic flow where fluid particles move in irregular paths, causing rapid mixing and energy dissipation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Critical velocity is the velocity of flow beyond which the flow changes from streamline to turbulent."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Reynolds number is a dimensionless parameter that determines whether the flow of a fluid is streamline or turbulent."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If Reynolds number is less than one thousand, flow is streamline, whereas above two thousand, flow is turbulent."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Equation of continuity states that for an incompressible, non-viscous fluid in streamline flow, mass flow rate remains constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Bernoulli's principle states that for an incompressible, non-viscous fluid flowing in a streamline, total energy per unit mass remains constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Bernoulli's theorem is a consequence of the law of conservation of energy applied to flowing fluids."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Venturimeter is a device based on Bernoulli's theorem used to measure the rate of flow of liquid through a pipe."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Torricelli's law states that the speed of efflux of a liquid from an open tank is equal to the speed of free fall."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Dynamic lift on an airplane wing is created due to the pressure difference between the upper and lower surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Magnus effect is the generation of a sidewise force on a spinning sphere moving through a fluid due to pressure differences."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Surface tension is the property of a liquid surface to shrink into the minimum surface area possible, acting like a stretched membrane."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Surface energy is the work done against intermolecular forces to increase the surface area of a liquid by unit area."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Surface tension is numerically equal to surface energy per unit area and is measured in Joules per square meter."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Angle of contact is the angle between the tangent to the liquid surface and solid surface at the point of contact."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For liquids that wet the solid surface, the angle of contact is acute, and the meniscus is concave."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For liquids that do not wet the solid surface, the angle of contact is obtuse, and the meniscus is convex."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Capillarity is the phenomenon of rise or fall of a liquid in a narrow tube relative to the adjacent level."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The height of capillary rise is directly proportional to surface tension and inversely proportional to tube radius and liquid density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Detergents decrease the surface tension of water, allowing it to wet dirt particles and clean clothes more effectively."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When temperature increases, the surface tension of a liquid decreases due to the decrease in intermolecular cohesive forces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Excess pressure inside a spherical liquid drop is given by two times the surface tension divided by the radius."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Excess pressure inside a spherical soap bubble is four times the surface tension divided by the radius due to two surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Viscosity of liquids decreases with increase in temperature, whereas viscosity of gases increases with increase in temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The unit of viscosity in the SI system is poiseuille, which is equal to Newton second per square meter."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gauge pressure is the difference between the absolute pressure and the atmospheric pressure measured at a given location."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Hydrostatic paradox states that the pressure at the bottom of a liquid column depends only on height, not the vessel shape."
  } as ScienceFact,
  {
    category: "Physics",
    text: "An ideal fluid is incompressible, has zero viscosity, and exhibits non-turbulent, irrotational flow under all conditions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a horizontal pipe, where velocity of the fluid is maximum, the pressure is minimum, according to Bernoulli's principle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Sprayer or atomizer works on Bernoulli's principle, where high-speed air creates low pressure to draw liquid upward."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The coefficient of viscosity of a gas is directly proportional to the square root of its absolute temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Poiseuille's formula gives the rate of flow of a liquid through a capillary tube under a constant pressure gradient."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The rate of flow through a capillary tube is directly proportional to the fourth power of the radius of the tube."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A small bubble of air in water rises slowly because of the viscous drag opposing its upward buoyant force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When two small drops of mercury merge, energy is released because the total surface area decreases, reducing surface energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The shape of a liquid drop is determined by the balance of surface tension forces, gravity, and external pressures."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Capillary rise does not violate the law of conservation of energy because the potential energy gain is funded by surface energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a capillary tube of insufficient length is used, the liquid rises to the top and adjusts its curvature without overflowing."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Viscous force between two liquid layers is proportional to the contact area and the velocity gradient perpendicular to flow."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The velocity of flow at which turbulence begins is directly proportional to viscosity and inversely to density and pipe diameter."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Under high pressure, the viscosity of most liquids increases, whereas the viscosity of water uniquely decreases initially."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The buoyant force does not depend on the density of the floating body, only on the density of the fluid."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Barometer is a device used to measure atmospheric pressure, using a column of mercury in a sealed glass tube."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The pressure inside a liquid increases linearly with depth, assuming the liquid is incompressible and has uniform density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Cohesive forces are the forces of attraction between molecules of the same substance, while adhesive forces act between different substances."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Water rises in a glass capillary tube because adhesive forces between glass and water are stronger than cohesive forces of water."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Mercury falls in a glass capillary tube because cohesive forces within mercury are stronger than adhesive forces between mercury and glass."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The paint brush fibers cling together when taken out of water because of the surface tension of the water film."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Hot soup is tastier than cold soup because hot soup has lower surface tension, spreading more easily over the tongue."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Oil spreads on the surface of water because the surface tension of oil is less than that of water."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The floating of a needle on water is due to surface tension supporting its weight, not due to buoyancy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a liquid wets a solid, the solid-gas interfacial energy is greater than the sum of solid-liquid and liquid-gas energies."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A fluid is a substance that cannot withstand shearing stress and begins to flow when any shearing force is applied."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The relative density of a substance is the ratio of its density to the density of water at four degrees Celsius."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Pascal's law is the fundamental principle behind hydraulic brakes used in modern automobiles for smooth deceleration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Temperature is a relative measure of the hotness or coldness of a body, representing average kinetic energy of its molecules."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Heat is the form of energy transferred between two systems due to a temperature difference existing between them."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Triple point of water is the unique temperature and pressure at which ice, water, and water vapor coexist in equilibrium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The triple point of water is defined as exactly two hundred seventy-three point sixteen Kelvin at standard pressure."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Linear expansion is the fractional change in length of a solid per unit change in temperature of the material."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Areal expansion is the fractional change in surface area of a solid per unit change in its temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Volume expansion is the fractional change in volume of a substance per unit change in its temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of the coefficients of linear, areal, and volume expansion for isotropic solids is one to two to three."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Water exhibits anomalous expansion, contracting as temperature increases from zero to four degrees Celsius, reaching maximum density at four."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Maximum density of water at four degrees Celsius allows aquatic life to survive at the bottom of frozen lakes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Specific heat capacity is the amount of heat required to raise the temperature of unit mass by one degree."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Molar specific heat capacity is the heat energy required to raise the temperature of one mole of substance by one degree."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Heat capacity is the product of mass and specific heat capacity, representing heat needed to raise body temperature by one degree."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Calorimetry is the science of measuring heat flow and energy changes associated with chemical or physical processes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The principle of calorimetry states that in an isolated system, heat lost by hot bodies equals heat gained by cold bodies."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Latent heat is the heat absorbed or released by a substance during a phase change at constant temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Latent heat of fusion is the heat required to change a unit mass of solid into liquid at melting point."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Latent heat of vaporization is the heat required to change unit mass of liquid into gas at boiling point."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Regelation is the phenomenon of melting of ice under pressure and solidifying again when the pressure is reduced."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Conduction is the process of heat transfer in solids through molecular vibrations without actual migration of particles."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermal conductivity is the rate of heat transfer through a unit area of material per unit temperature gradient."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Convection is the heat transfer process in fluids through the actual bulk movement of the heated fluid particles."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Radiation is the mode of heat transfer that does not require any material medium, occurring via electromagnetic waves."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Blackbody is an ideal body that absorbs all electromagnetic radiation falling on it, regardless of frequency or angle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Stefan-Boltzmann law states that total energy radiated per unit area of a blackbody is proportional to fourth power of temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Wien's displacement law states that wavelength corresponding to maximum radiation intensity is inversely proportional to absolute temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Newton's law of cooling states that the rate of loss of heat is proportional to temperature difference with surroundings."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Newton's law of cooling is an approximation valid only for small temperature differences between the body and surroundings."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Greenhouse effect is the warming of Earth's surface due to atmospheric gases trapping outgoing infrared radiation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A thermal insulator is a material with low thermal conductivity that minimizes the rate of heat transfer."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Bimetallic strip consists of two different metals bonded together that bend when heated due to different expansion coefficients."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Invar is an alloy of iron and nickel with an extremely low coefficient of thermal expansion, used in clocks."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Pyrometer is an instrument used to measure very high temperatures of bodies by analyzing the radiated thermal energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Prevost's theory of heat exchange states that all bodies emit and absorb thermal radiation at all temperatures above absolute zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Emissive power of a body is the total thermal radiation emitted per unit area per unit time at a given temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Absorptive power is the fraction of incident thermal radiation absorbed by a surface, which is equal to one for blackbodies."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kirchhoff's law of radiation states that at any temperature, the ratio of emissive power to absorptive power is constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Good absorbers of radiation are also good emitters of radiation at the same temperature, according to Kirchhoff's law."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Solar constant is the energy received per second per unit area from the Sun at Earth's mean distance, outside atmosphere."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The value of the solar constant is approximately one point three six kilowatts per square meter under standard conditions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a solid melts, its entropy increases because the molecular structure becomes more disordered than in the solid phase."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Latent heat of vaporization is always greater than latent heat of fusion for the same substance due to larger volume change."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The specific heat capacity of water is exceptionally high, which makes it an excellent coolant in automobile radiators."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Boiling point of a liquid increases with increase in pressure, which is the working principle of a pressure cooker."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Freezing point of water decreases with increase in pressure, explaining the movement of glaciers under gravitational force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermal resistance of a conductor is directly proportional to its length and inversely proportional to area and thermal conductivity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Sea breeze blows during the day because land heats up faster than water, creating low pressure over the land."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Land breeze blows during the night because land cools down faster than water, creating high pressure over the land."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A blackbody spectrum shows a continuous distribution of wavelengths, with a peak that shifts to shorter wavelengths as temperature rises."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Stefan's constant has an approximate value of five point six seven multiplied by ten to the power minus eight."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The coefficient of thermal expansion of a gas at constant pressure is equal to the reciprocal of its absolute temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In steady state of heat conduction, the temperature of every cross-section of the rod remains constant with time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermal expansion is caused by the asymmetric nature of potential energy curves of atoms in a crystal lattice."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Perfect blackbody can be practically realized by a hollow double-walled sphere with a small hole, known as Ferry's blackbody."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Red heat corresponds to lower temperature, while white heat corresponds to much higher temperature of an emitting solid body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermopile is a sensitive device used to detect and measure very small intensities of incident thermal radiation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The specific heat of a substance becomes infinite during a phase change because heat is absorbed without temperature increase."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For gases, specific heat at constant pressure is always greater than specific heat at constant volume due to expansion work."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermal diffusivity is the ratio of thermal conductivity to heat capacity per unit volume, measuring rate of temperature equalization."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The cooling produced by evaporation is due to the absorption of latent heat of vaporization from the remaining liquid."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Heat transfer by radiation travels at the speed of light in vacuum, which is three times ten to the eighth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Dew point is the temperature at which air becomes saturated with water vapor, leading to condensation of water droplets."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Relative humidity is the ratio of actual water vapor pressure to saturated vapor pressure at the same temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The Kelvin temperature scale is an absolute scale where zero Kelvin represents the temperature of zero molecular kinetic energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermal expansion of solids must be compensated in railway tracks by leaving small gaps between adjacent iron rails."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The rate of cooling of a body depends on the surface area, nature of the surface, and temperature difference."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Steam at one hundred degrees Celsius causes more severe burns than water at the same temperature due to latent heat."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermostat is a device that maintains a constant temperature in a system by regulating the flow of heat energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Zeroth law of thermodynamics states that if two systems are in thermal equilibrium with a third, they are in equilibrium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Zeroth law of thermodynamics defines the concept of temperature and justifies the use of thermometers for temperature measurement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "First law of thermodynamics states that heat added to a system equals change in internal energy plus work done."
  } as ScienceFact,
  {
    category: "Physics",
    text: "First law of thermodynamics is a statement of the law of conservation of energy applied to thermodynamic systems."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Internal energy of an ideal gas is a function of temperature only, depending on the kinetic energies of molecules."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Isothermal process is a thermodynamic process that occurs at a constant temperature throughout the expansion or compression."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For an isothermal process, the change in internal energy of an ideal gas is zero because temperature remains constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work done in an isothermal expansion of an ideal gas is n R T natural log of final to initial volume."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Adiabatic process is a thermodynamic process in which no heat exchange occurs between the system and its surroundings."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The equation of state for an adiabatic process of an ideal gas is P V raised to gamma equals constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gamma is the ratio of specific heat capacity at constant pressure to specific heat capacity at constant volume."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work done during an adiabatic process of an ideal gas depends only on the initial and final temperatures."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Isobaric process is a thermodynamic process that occurs at a constant pressure, where work done is P delta V."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Isochoric process is a thermodynamic process at constant volume, where work done by the system is always zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an isochoric process, all the heat supplied to the system is utilized to change its internal energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Reversible process is a process that can be retraced in the reverse direction so that system and surroundings return to initial states."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Irreversible process is a process that cannot be retraced, resulting in a net increase in the entropy of the universe."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Second law of thermodynamics states that heat cannot spontaneously flow from a colder body to a hotter body."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kelvin-Planck statement of the second law says that a heat engine cannot convert all absorbed heat into work."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Clausius statement of the second law says that work must be done to transfer heat from cold to hot."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Heat engine is a device that converts heat energy from a source into mechanical work through a cyclic process."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Efficiency of a heat engine is the ratio of net work done to total heat absorbed from source."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Carnot engine is a theoretical reversible heat engine operating between two temperatures with the maximum possible efficiency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Carnot cycle consists of two isothermal processes and two adiabatic processes, all of which are perfectly reversible."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Efficiency of a Carnot engine depends only on source and sink temperatures, not on the working substance."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Efficiency of Carnot engine is one minus the ratio of absolute sink temperature to absolute source temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "No engine can be more efficient than a Carnot engine operating between the same two temperatures, by Carnot's theorem."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Refrigerator or heat pump is a heat engine operating in reverse, transferring heat from sink to source using work."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Coefficient of performance of a refrigerator is the ratio of heat extracted from cold reservoir to work input."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Entropy is a thermodynamic property that measures the degree of molecular disorder or randomness within a system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In any spontaneous process, the total entropy of the universe always increases, tending towards a maximum value."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The slope of an adiabatic curve on a P-V diagram is steeper than that of an isothermal curve by factor gamma."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Cyclic process is a process in which a system returns to its initial state, making net change in internal energy zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a cyclic process, the net work done equals the net heat transferred to the system during the cycle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Quasi-static process is an infinitely slow process such that the system remains in thermodynamic equilibrium at all stages."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The area enclosed by a cycle on a pressure-volume indicator diagram represents the net work done during the cycle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Work done by a gas during expansion is positive, while work done on the gas during compression is negative."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Mayor's formula states that Cp minus Cv equals R for one mole of an ideal gas."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The internal energy of a system is a state function because it depends only on the state, not the path."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Heat and work are path functions because their values depend on the specific path taken during the thermodynamic process."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Free expansion is an adiabatic expansion of a gas into vacuum where no work is done and internal energy is constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In free expansion of an ideal gas, temperature remains constant because no work is done against external pressure."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Third law of thermodynamics states that the entropy of a pure crystalline substance at absolute zero is exactly zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A refrigerator cannot achieve absolute zero because the coefficient of performance drops to zero as temperature approaches absolute zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "During adiabatic compression, the temperature of a gas increases because work is done on the gas, increasing internal energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "During adiabatic expansion, the temperature of a gas decreases because the gas does work at the expense of internal energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Air escapes from a punctured tire rapidly, which is an adiabatic expansion process causing a noticeable drop in temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The compression ratio is the ratio of the maximum volume to the minimum volume of a cylinder in heat engines."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an isothermal compression, heat must be continuously removed from the gas to maintain a constant temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermodynamic state variables are macro properties like pressure, volume, temperature, and mass that specify equilibrium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Intensive state variables are independent of the size of the system, such as pressure, temperature, and density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Extensive state variables depend on the size of the system, such as volume, mass, and total internal energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "An isolated system can exchange neither energy nor matter with its surroundings, keeping total internal energy constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A closed system can exchange energy but not matter with its surroundings, whereas open systems exchange both."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The Carnot efficiency can reach one hundred percent only if the sink temperature is absolute zero, which is practically impossible."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A heat engine rejects some heat to the sink because converting all heat into work violates the second law."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a reversible adiabatic process, entropy remains constant, which is why it is also called an isentropic process."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The change in entropy is defined as the heat added reversibly divided by the absolute temperature of the process."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When water freezes into ice, its entropy decreases locally, but the surrounding entropy increases by a greater amount."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The efficiency of a real engine is always less than the Carnot efficiency due to friction and heat losses."
  } as ScienceFact,
  {
    category: "Physics",
    text: "During a phase transition, the heat exchanged goes into changing intermolecular potential energy, keeping kinetic temperature constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For an adiabatic process, the product of temperature and volume raised to gamma minus one remains constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For an adiabatic process, the product of pressure raised to one minus gamma and temperature raised to gamma is constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The work done in an isobaric process is equal to the area under the constant pressure line on indicator diagram."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The work done in an isochoric process is zero because there is no displacement along the volume axis."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A mixture of non-interacting ideal gases has a total internal energy equal to the sum of individual internal energies."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The coefficient of performance of a Carnot refrigerator is sink temperature divided by source temperature minus sink temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Thermodynamics deals only with macroscopic properties of a system and does not make assumptions about molecular structure."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic theory of gases assumes that gas molecules are point masses in continuous, random motion, colliding elastically."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The volume occupied by gas molecules is negligible compared to the total volume of the container under normal conditions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "There are no attractive or repulsive intermolecular forces between the molecules of an ideal gas."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The collisions of gas molecules with each other and the container walls are perfectly elastic, conserving kinetic energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The pressure exerted by a gas is due to the continuous bombardment of molecules on the walls of the container."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Pressure of an ideal gas is equal to one-third of the product of density and mean square velocity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The average translational kinetic energy of a gas molecule is directly proportional to its absolute temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The average kinetic energy of one mole of a monoatomic gas is three-halves R multiplied by absolute temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Root mean square velocity of gas molecules is the square root of the average of the squares of velocities."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Root mean square velocity is equal to the square root of three R T divided by molecular mass."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Most probable speed is the speed possessed by the maximum fraction of gas molecules at a given temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Average speed of gas molecules is the arithmetic mean of the speeds of all molecules in the gas."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of root mean square speed, average speed, and most probable speed is root three, root eight over pi, root two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Maxwell-Boltzmann distribution describes the distribution of molecular speeds in a gas at a specific temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Degrees of freedom refers to the number of independent coordinates required to specify the position and configuration of system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A monoatomic gas molecule has three translational degrees of freedom, representing motion along three perpendicular axes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A diatomic gas molecule has five degrees of freedom at room temperature: three translational and two rotational."
  } as ScienceFact,
  {
    category: "Physics",
    text: "At very high temperatures, diatomic molecules gain two vibrational degrees of freedom, making a total of seven."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Law of equipartition of energy states that total energy of a system is shared equally among all degrees of freedom."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The energy associated with each degree of freedom per molecule is half k B T, where k B is Boltzmann constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The specific heat capacity at constant volume for a monoatomic gas is three-halves R."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The specific heat capacity at constant volume for a diatomic gas at room temperature is five-halves R."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of specific heats gamma for a monoatomic gas is approximately one point six seven."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of specific heats gamma for a diatomic gas at room temperature is approximately one point four."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Triatomic or polyatomic gases have higher degrees of freedom, which decreases their ratio of specific heats."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Mean free path is the average distance traveled by a gas molecule between two successive collisions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Mean free path is inversely proportional to molecular density and the square of the molecular diameter."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Avogadro's number is the number of constituent particles in one mole of a substance, approximately six times ten to twenty-three."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Boyle's law states that at constant temperature, the volume of a given mass of gas is inversely proportional to pressure."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Charles's law states that at constant pressure, the volume of a given mass of gas is directly proportional to temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Dalton's law of partial pressures states that total pressure of a non-reactive gas mixture equals sum of partial pressures."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Ideal gas equation P V equals n R T combines Boyle's law, Charles's law, and Avogadro's law."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Real gases behave like ideal gases only under conditions of extremely low pressure and high temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Van der Waals equation modifies ideal gas law by accounting for molecular volume and intermolecular attractive forces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Boltzmann constant is the gas constant per molecule, equal to universal gas constant divided by Avogadro's number."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The value of Boltzmann constant is approximately one point three eight multiplied by ten to power minus twenty-three."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The kinetic interpretation of temperature shows that absolute zero is the temperature at which molecular motion ceases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in a gas is proportional to the root mean square speed of its molecules."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If the temperature of a gas is quadrupled, the root mean square speed of the molecules is doubled."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Light gases like hydrogen have higher root mean square speed than heavy gases like oxygen at same temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Earth's atmosphere lacks hydrogen because the root mean square speed of hydrogen exceeds Earth's escape velocity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The average velocity of gas molecules in equilibrium is zero because molecules move in all directions with equal probability."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The specific heat capacity of solids at high temperatures approaches three R, according to the Dulong-Petit law."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The specific heat capacity of water is the sum of contributions from both translational and vibrational modes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "At low temperatures, the degrees of freedom of a gas freeze out, causing specific heat to decrease."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The mean free path of a gas decreases as the pressure of the gas increases at constant temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The mean free path of a gas increases as the temperature increases at constant pressure."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Brownian motion is the continuous, random, zig-zag motion of microscopic particles suspended in a fluid due to collisions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Brownian motion provides direct experimental evidence for the existence of atoms and molecules and their thermal motion."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The internal energy of one mole of a polyatomic gas with f degrees of freedom is f halves R T."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of specific heats gamma for a polyatomic gas is one plus two divided by degrees of freedom."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Universal gas constant R has a value of approximately eight point three one Joules per mole Kelvin."
  } as ScienceFact,
  {
    category: "Physics",
    text: "An ideal gas cannot be liquefied because there are no intermolecular forces to bind the molecules together."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The collision frequency is the number of collisions a gas molecule undergoes per unit time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Collision frequency is directly proportional to average molecular speed and inversely proportional to mean free path."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Graham's law of diffusion states that rate of diffusion of a gas is inversely proportional to square root of density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The pressure of a gas is independent of the shape of the container, depending only on number density and temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a gas, the time of collision is negligible compared to the time interval between two successive collisions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Real gases deviate from ideal behavior due to intermolecular attractions at high pressure and molecular volume at low temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The molar volume of any ideal gas at standard temperature and pressure is approximately twenty-two point four liters."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The average kinetic energy of gas molecules depends only on temperature and is independent of the nature of the gas."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The number of molecules per unit volume of an ideal gas at standard conditions is called Loschmidt number."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The specific heat of a gas at constant volume depends on the molecular structure and degrees of freedom."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A gas with higher degrees of freedom has a higher molar specific heat capacity at constant volume."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of specific heats gamma determines the speed of sound and the rate of temperature change in adiabatic processes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The average kinetic energy per degree of freedom is same for all gases at the same absolute temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The degrees of freedom of a rigid triatomic molecule like carbon dioxide is six at normal temperatures."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The root mean square speed of gas molecules is always greater than the average speed and most probable speed."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Periodic motion repeats its path after a fixed, regular interval of time called the time period."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Frequency represents the number of periodic oscillations completed in one second and is measured in Hertz."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Every oscillatory motion is periodic, but every periodic motion is not necessarily oscillatory in nature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Restoring force in an oscillatory system always acts in a direction opposite to the displacement from mean position."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The mean position of an oscillating particle represents a state of stable equilibrium with minimum potential energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Simple harmonic motion is a special case of oscillatory motion where restoring force is directly proportional to displacement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The differential equation of simple harmonic motion is given by d2x/dt2 plus omega squared x equals zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The angular frequency omega is equal to two pi times the frequency of the simple harmonic oscillator."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Displacement in simple harmonic motion is represented by a sinusoidal function of time with constant amplitude."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase of an oscillating particle represents its state of motion regarding position and direction of travel."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase constant or epoch represents the initial phase of the simple harmonic oscillator at time t equals zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Velocity in simple harmonic motion is maximum at the mean position and zero at the extreme positions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Velocity of a simple harmonic oscillator at displacement x is omega times square root of A squared minus x squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration in simple harmonic motion is maximum at extreme positions and zero at the mean position."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Acceleration of a simple harmonic oscillator is always directed towards the mean position and opposes displacement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase difference between displacement and velocity of a particle in simple harmonic motion is pi by two radians."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase difference between velocity and acceleration of a particle in simple harmonic motion is pi by two radians."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase difference between displacement and acceleration of a particle in simple harmonic motion is pi radians."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The acceleration of a simple harmonic oscillator is proportional to the negative of the displacement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a spring-mass system, the spring constant k represents the restoring force per unit displacement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a spring-mass system is two pi times the square root of mass divided by spring constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a spring of constant k is cut into two equal parts, each part has a spring constant of two k."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a spring of constant k is cut in ratio m to n, the constant of the parts becomes k(m+n)/m and k(m+n)/n."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When two springs are connected in series, the equivalent spring constant is k1 k2 divided by k1 plus k2."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a series combination of springs, the restoring force is same in all springs but displacements are different."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When two springs are connected in parallel, the equivalent spring constant is the sum of individual spring constants."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a parallel combination of springs, displacement is the same for all springs but restoring forces are different."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Kinetic energy in simple harmonic motion is maximum at mean position and zero at extreme positions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Potential energy in simple harmonic motion is zero at mean position and maximum at extreme positions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The potential energy of a simple harmonic oscillator at displacement x is half k times x squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The kinetic energy of a simple harmonic oscillator at displacement x is half k times (A squared minus x squared)."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The total mechanical energy of a simple harmonic oscillator remains constant at all points of its motion."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Total energy of a simple harmonic oscillator is directly proportional to mass and square of frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Total energy of a simple harmonic oscillator is directly proportional to the square of its amplitude."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The potential energy curve of a simple harmonic oscillator is a parabola with its vertex at the mean position."
  } as ScienceFact,
  {
    category: "Physics",
    text: "At displacement equal to A divided by square root of two, kinetic energy equals potential energy in simple harmonic motion."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The average kinetic energy over one complete cycle of a simple harmonic oscillator is one-fourth k A squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The average potential energy over one complete cycle of a simple harmonic oscillator is one-fourth k A squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The frequency of potential and kinetic energy oscillations in simple harmonic motion is twice that of displacement oscillations."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Time period of a simple pendulum is independent of the mass and material of the bob."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Time period of a simple pendulum of length L is two pi times square root of L divided by g."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For small amplitudes, the motion of a simple pendulum is simple harmonic, but deviates for larger amplitudes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A second's pendulum is a simple pendulum whose time period is exactly equal to two seconds."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The effective length of a second's pendulum on Earth is approximately ninety-nine point three centimeters."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an elevator accelerating upwards with acceleration a, the effective time period of a simple pendulum decreases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an elevator accelerating downwards with acceleration a, the effective time period of a simple pendulum increases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a freely falling elevator, the effective gravity is zero, so the simple pendulum has infinite time period."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a pendulum bob is charged and placed in an electric field, its time period changes based on field direction."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a simple pendulum of infinite length is approximately eighty-four point six minutes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If the length of a simple pendulum is increased to four times, its time period becomes doubled."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a simple pendulum is moved from Earth to Moon, its time period increases due to lower gravity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a simple pendulum increases as we move from the poles to the equator of Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a simple pendulum bob is immersed in a liquid of density d, its effective time period increases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a physical pendulum is two pi times square root of I divided by m g d."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a torsional pendulum is two pi times the square root of I divided by C."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The restoring torque in a torsional pendulum is directly proportional to the angular displacement of the wire."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In free oscillations, a system vibrates with its natural frequency without any resistive forces acting on it."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Damped oscillations occur when resistive forces cause the amplitude of oscillation to decrease exponentially over time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The differential equation of damped simple harmonic motion includes a term proportional to the velocity of the particle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The amplitude of damped oscillations at time t is given by A zero e raised to minus b t over two m."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The total mechanical energy of a damped harmonic oscillator decreases exponentially with time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a damped harmonic oscillator, the relaxation time is the time in which amplitude reduces to one-over-e of its initial value."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Forced oscillations occur when an external periodic force drives the system at a frequency different from its natural frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In forced oscillations, the system initially vibrates with its natural frequency and eventually settles into the driver frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Amplitude resonance occurs when the frequency of the driving force equals the natural frequency of the system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The sharpness of resonance in forced oscillations depends inversely on the damping coefficient of the medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Quality factor or Q-factor of an oscillator is two pi times energy stored divided by energy lost per cycle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A high quality factor indicates that the system is lightly damped and the resonance is highly sharp."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Velocity resonance in forced oscillations occurs when the driving frequency matches the natural undamped frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In the presence of heavy damping, the resonant frequency shifts to a value lower than the natural frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A simple harmonic motion can be represented as the projection of uniform circular motion on a diameter of the circle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The reference circle method is highly useful for finding the phase relationship between two simple harmonic motions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a spring-mass system, the mass of the spring is usually assumed to be negligible compared to the suspended mass."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If the mass of the spring is m_s, the effective mass of the spring-mass system becomes m plus m_s over three."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A cylinder floating vertically in a liquid executes simple harmonic motion when depressed slightly and released."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A body dropped into a tunnel dug along a diameter of the Earth executes simple harmonic motion under gravity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a body oscillating in a tunnel through the Earth is about eighty-four point six minutes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A U-tube filled with liquid of column length L executes simple harmonic motion with time period two pi square root L over two g."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A ball rolling in a concave bowl of radius R executes simple harmonic motion for small angular displacements."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a ball rolling in a bowl of radius R is two pi square root of R minus r over g."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The motion of a piston in an automobile engine cylinder is approximately simple harmonic for small stroke length."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a diatomic molecule vibrates, the motion of the atoms can be approximated as simple harmonic near equilibrium distance."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The force constant of a diatomic molecule is related to the second derivative of the potential energy at equilibrium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A simple pendulum bob suspended by a string of length L has potential energy proportional to L times one minus cos theta."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The restoring force on a simple pendulum bob is the component of gravity acting tangent to the circular path."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The tension in the string of a simple pendulum is maximum at the mean position and minimum at the extreme positions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The tension in a simple pendulum string at the mean position is m g plus m v squared over L."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The tension in a simple pendulum string at extreme positions is m g times the cosine of maximum displacement angle."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If the bob of a simple pendulum is hollow and filled with mercury, its time period remains unaffected."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a hole is drilled at the bottom of a hollow mercury-filled bob, the time period first increases then decreases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a simple pendulum increases with temperature due to thermal expansion of the suspending wire."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A simple pendulum cannot oscillate in an artificial satellite because the effective acceleration due to gravity is zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The motion of a simple pendulum is non-harmonic for large angular displacements because sin theta cannot be approximated as theta."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a simple pendulum for large amplitudes is greater than two pi square root of L over g."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a physical pendulum, the minimum time period occurs when the distance from pivot to center of mass equals radius of gyration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The center of oscillation and center of suspension of a physical pendulum are mutually interchangeable without changing time period."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a torsional pendulum, the torsional constant C is given by pi eta r raised to four over two L."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The damping force acting on an oscillator is typically modeled as opposing the velocity vector of the moving mass."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For an underdamped oscillator, the motion remains oscillatory but the amplitude decreases continuously over successive cycles."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For an overdamped system, the displaced mass returns slowly to the equilibrium position without executing any oscillations."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A critically damped system returns to its equilibrium position in the shortest possible time without oscillating."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In critical damping, the damping coefficient equals twice the square root of the product of mass and spring constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The mechanical energy of a damped oscillator is dissipated as heat in the surrounding viscous medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In forced oscillations, the steady-state frequency of the system is equal to the frequency of the external driver."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Under very high driving frequencies, the amplitude of forced oscillations approaches zero regardless of the damping constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Under very low driving frequencies, the amplitude of forced oscillations is determined solely by the spring constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase difference between driver force and displacement in forced oscillations is pi at high driving frequencies."
  } as ScienceFact,
  {
    category: "Physics",
    text: "At resonance, the velocity of the forced oscillator is in phase with the driving periodic force."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Resonance is sharp when damping is small and flat when the damping constant is large."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The sharpness of resonance can be defined by the half-width of the power resonance curve."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In simple harmonic motion, the average kinetic energy over time is equal to the average potential energy over time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The average kinetic energy over displacement in simple harmonic motion is one-third of the total energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The average potential energy over displacement in simple harmonic motion is one-sixth of the total energy."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of average kinetic energy over time to average kinetic energy over displacement is three to two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A liquid column of length L in a vertical U-tube executes simple harmonic oscillations of period two pi root L over two g."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a liquid column in a U-tube is independent of the density of the liquid."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a liquid column in a U-tube is independent of the cross-sectional area of the tube."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A block of mass m placed on a horizontal table connected to two springs k1 and k2 in series has period T."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A block of mass m placed on a horizontal table between two springs k1 and k2 in parallel has period T."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a body of mass m is suspended from a spring of constant k, the static extension is m g over k."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of vertical oscillations of a spring-mass system is two pi square root of static extension divided by g."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a spring-mass system is taken to a gravity-free space, its time period of oscillation remains unchanged."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The frequency of oscillations of a spring-mass system depends on the mass and the force constant of the spring."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The frequency of oscillations of a spring-mass system is independent of the acceleration due to gravity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The restoring force in a spring-mass system is due to the elastic properties of the spring material."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When two springs of constants k1 and k2 are connected in series, the effective force constant is smaller than either."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When two springs of constants k1 and k2 are connected in parallel, the effective force constant is larger than either."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a mass m is suspended by a spring of constant k in a lift accelerating upwards, the equilibrium position shifts downwards."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a mass m is suspended by a spring of constant k in a lift accelerating downwards, the equilibrium position shifts upwards."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of oscillations of a spring-mass system in an accelerating lift remains completely unchanged."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In simple harmonic motion, the displacement and acceleration are always in opposite directions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The displacement-time graph of simple harmonic motion is a sine or cosine curve starting from origin or extreme."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The velocity-time graph of simple harmonic motion is a cosine or sine curve shifted by pi by two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The acceleration-time graph of simple harmonic motion is a sine or cosine curve shifted by pi."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The velocity-displacement graph of a simple harmonic oscillator is an ellipse with semi-axes A and omega A."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The acceleration-displacement graph of a simple harmonic oscillator is a straight line with a negative slope."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The acceleration-velocity graph of a simple harmonic oscillator is an ellipse with semi-axes omega A and omega squared A."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The total energy of a simple harmonic oscillator is constant only if there are no dissipative forces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If the amplitude of a simple harmonic oscillator is doubled, its total mechanical energy increases by four times."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If the frequency of a simple harmonic oscillator is doubled, its total mechanical energy increases by four times."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The potential energy of a simple harmonic oscillator is minimum at the mean position and maximum at extreme positions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The kinetic energy of a simple harmonic oscillator is maximum at the mean position and minimum at extreme positions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In simple harmonic motion, the potential energy is equal to kinetic energy when displacement is A over root two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The kinetic energy of a simple harmonic oscillator is three times the potential energy at displacement A over two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The potential energy of a simple harmonic oscillator is three times the kinetic energy at displacement root three A over two."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A simple pendulum bob of density d oscillating in water of density rho has effective acceleration g times one minus rho over d."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a simple pendulum bob is immersed in water, its time period of oscillation increases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A second's pendulum has a time period of exactly two seconds and frequency of zero point five Hertz."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The length of a second's pendulum on the Moon is less than its length on the Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A simple pendulum will have a time period of infinity at the center of the Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A simple pendulum bob suspended from the roof of a trolley moving with horizontal acceleration a has period T."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The effective acceleration due to gravity for a pendulum in a horizontally accelerating trolley is root g squared plus a squared."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A simple pendulum with a bob of mass m and charge q oscillates in a vertical downward electric field E."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A simple pendulum with a bob of mass m and charge q oscillates in a vertical upward electric field E."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a simple pendulum bob is negatively charged and oscillates over a positively charged plate, its time period decreases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If a simple pendulum bob is positively charged and oscillates over a positively charged plate, its time period increases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a simple pendulum of length equal to the radius of Earth is fifty-nine point eight minutes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a simple pendulum of infinite length is eighty-four point six minutes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The maximum time period of a simple pendulum on the surface of the Earth is eighty-four point six minutes."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a physical pendulum, the time period is minimum when the distance of pivot from center of gravity is equal to radius of gyration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time period of a torsional pendulum is independent of the amplitude of angular oscillations."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The torsional constant of a wire is directly proportional to the fourth power of its radius."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The torsional constant of a wire is inversely proportional to the length of the wire."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In damped oscillations, the frequency of oscillation is slightly less than the natural frequency of the system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The amplitude of damped oscillations decreases exponentially with time due to viscous drag or friction."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The mechanical energy of a damped oscillator decreases exponentially with time at twice the rate of amplitude decay."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In forced oscillations, the amplitude of oscillation depends on the difference between driving frequency and natural frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In forced oscillations, the amplitude of oscillation is inversely proportional to the damping constant at resonance."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Sharpness of resonance is high when the quality factor of the oscillator is high."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Quality factor is a dimensionless parameter that describes how underdamped an oscillator is."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Wave motion is the propagation of a disturbance through a medium without the actual transport of matter."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Mechanical waves require a material medium for their propagation and are governed by Newton's laws."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Electromagnetic waves do not require a material medium for propagation and can travel through vacuum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Matter waves are associated with moving subatomic particles like electrons and are described by quantum mechanics."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The propagation of mechanical waves depends on the elastic and inertial properties of the medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Elasticity allows the particles of the medium to return to their original positions after being displaced."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Inertia allows the particles of the medium to store energy and overshoot their mean positions during vibration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a transverse wave, the particles of the medium oscillate perpendicular to the direction of wave propagation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Transverse waves propagate through the medium in the form of alternating crests and troughs."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Transverse waves can propagate only in media that possess shear modulus, such as solids and liquid surfaces."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Transverse waves cannot propagate inside gases or liquids because fluids do not support shear stresses."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a longitudinal wave, the particles of the medium oscillate parallel to the direction of wave propagation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Longitudinal waves propagate through the medium in the form of alternating compressions and rarefactions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Longitudinal waves can propagate in solids, liquids, and gases because all media possess bulk modulus."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Wavelength is the distance between two consecutive particles of the medium vibrating in the same phase."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The wave speed is the speed with which the wave disturbance travels through the medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The relation between wave speed, frequency, and wavelength is given by v equals frequency times wavelength."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Particle velocity is the velocity of an individual particle of the medium executing oscillations about its mean position."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Wave velocity is constant in a homogeneous medium, whereas particle velocity varies continuously with time and position."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of a transverse wave on a stretched string is square root of tension divided by linear mass density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The linear mass density of a string is the mass per unit length of the string."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of a transverse wave on a string increases when the tension in the string is increased."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of a transverse wave on a string decreases when a thicker string of higher linear density is used."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of a longitudinal wave in a solid rod is square root of Young's modulus divided by density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of a longitudinal wave in a fluid is square root of Bulk modulus divided by density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Newton's formula for the speed of sound in a gas assumes that sound propagation is an isothermal process."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Newton's formula predicts the speed of sound in air to be approximately two hundred and eighty meters per second."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Laplace's correction states that sound propagation in a gas is an adiabatic process, not isothermal."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Laplace's formula for the speed of sound in a gas is square root of gamma times pressure divided by density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Gamma is the ratio of specific heats of the gas, which is approximately one point four for air."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Laplace's corrected formula predicts the speed of sound in air to be about three hundred and thirty-two meters per second."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in a gas is independent of pressure if the temperature remains constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in a gas is directly proportional to the square root of its absolute temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in a gas decreases as the molecular weight of the gas increases at constant temperature."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in humid air is greater than in dry air because humid air has lower density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in a medium is affected by the wind speed along the direction of wave propagation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The progressive wave equation is represented by y equals A sin of k x minus omega t plus phi."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The wave number or propagation constant k is equal to two pi divided by the wavelength."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase velocity of a wave is the velocity of a point of constant phase and equals omega over k."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The relation between particle velocity and wave velocity is particle velocity equals negative wave velocity times wave slope."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The maximum particle velocity in a progressive wave is equal to the amplitude times the angular frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The maximum particle acceleration in a progressive wave is equal to amplitude times square of angular frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The principle of superposition states that the net displacement of a particle is the vector sum of individual displacements."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Interference is the phenomenon of redistribution of wave energy due to the superposition of two coherent waves."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Coherent sources emit light or sound waves with a constant phase difference and same frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Constructive interference occurs when two waves meet in phase, resulting in maximum amplitude and intensity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Destructive interference occurs when two waves meet in opposite phase, resulting in minimum amplitude and intensity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase difference for constructive interference is an even multiple of pi, corresponding to integer wavelength path difference."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase difference for destructive interference is an odd multiple of pi, corresponding to half-integer wavelength path difference."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The intensity of a wave is directly proportional to the square of its amplitude."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of maximum to minimum intensity in interference is the square of amplitude sum over amplitude difference."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a wave is reflected from a rigid boundary, it undergoes a phase change of pi radians."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a wave is reflected from a free boundary, it undergoes no phase change or zero phase change."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A compression reflecting from a rigid boundary reflects as a compression, maintaining the pressure phase."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A compression reflecting from an open end or free boundary reflects as a rarefaction."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Standing or stationary waves are formed by the superposition of two identical waves travelling in opposite directions."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a standing wave, there is no net transmission of energy across any cross-section of the medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Nodes are points in a standing wave where the displacement amplitude is permanently zero."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Antinodes are points in a standing wave where the displacement amplitude is maximum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The distance between any two consecutive nodes in a standing wave is equal to half the wavelength."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The distance between any two consecutive antinodes in a standing wave is equal to half the wavelength."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The distance between a node and its adjacent antinode in a standing wave is one-fourth of the wavelength."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a standing wave on a string fixed at both ends, nodes are formed at both boundaries."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The fundamental frequency of a stretched string of length L fixed at both ends is v over two L."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The frequencies of different harmonics in a stretched string fixed at both ends are integer multiples of fundamental frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a stretched string fixed at both ends, both even and odd harmonics are present in the vibration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The fundamental mode of vibration is also called the first harmonic of the oscillating system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "An overtone is any resonant frequency higher than the fundamental frequency of the system."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a string fixed at both ends, the first overtone corresponds to the second harmonic."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of a transverse wave in a string can be measured by creating standing waves on it."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Sonometer is an instrument used to study the transverse vibrations of stretched strings and verify laws of vibration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "According to the law of length for a sonometer, frequency is inversely proportional to the resonating length of string."
  } as ScienceFact,
  {
    category: "Physics",
    text: "According to the law of tension for a sonometer, frequency is directly proportional to square root of tension."
  } as ScienceFact,
  {
    category: "Physics",
    text: "According to the law of mass for a sonometer, frequency is inversely proportional to square root of linear density."
  } as ScienceFact,
  {
    category: "Physics",
    text: "An organ pipe is a tube in which longitudinal standing waves of sound are set up."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A closed organ pipe is closed at one end and open at the other end."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a closed organ pipe, a displacement node is formed at closed end and antinode at open end."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The fundamental frequency of a closed organ pipe of length L is v over four L."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a closed organ pipe, only odd harmonics are present in the sound spectrum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of frequencies of harmonics in a closed organ pipe is one to three to five to seven."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a closed organ pipe, the first overtone corresponds to the third harmonic."
  } as ScienceFact,
  {
    category: "Physics",
    text: "An open organ pipe is open at both ends of the tube."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an open organ pipe, displacement antinodes are formed at both open ends of the tube."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The fundamental frequency of an open organ pipe of length L is v over two L."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an open organ pipe, both even and odd harmonics are present in the sound spectrum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The ratio of frequencies of harmonics in an open organ pipe is one to two to three to four."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For an open organ pipe, the first overtone corresponds to the second harmonic."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The fundamental frequency of an open organ pipe is twice that of a closed organ pipe of same length."
  } as ScienceFact,
  {
    category: "Physics",
    text: "End correction is the small distance by which the antinode extends beyond the open end of the pipe."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The end correction for a single open end of radius r is approximately zero point six times r."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The effective length of a closed organ pipe with end correction is L plus zero point six times r."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The effective length of an open organ pipe with end correction is L plus one point two times r."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Resonance tube experiment is used to determine the speed of sound in air using tuning forks."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a resonance tube experiment, the first resonance occurs at length approximately equal to wavelength over four."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a resonance tube experiment, the second resonance occurs at length approximately equal to three wavelength over four."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in a resonance tube is given by two times frequency times L2 minus L1."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Beats is the phenomenon of periodic variations in intensity of sound heard when two waves of close frequencies superpose."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The beat frequency is equal to the absolute difference between the frequencies of the two superposing waves."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The time interval between two successive waxings or wanings in beats is one over the beat frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Human ear cannot distinguish beats if the frequency difference between the two sources exceeds ten Hertz."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a tuning fork is loaded with a small amount of wax, its vibration frequency decreases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When the prongs of a tuning fork are filed, its vibration frequency increases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Tuning forks are used as standards of frequency for tuning musical instruments and conducting physics experiments."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Doppler effect is the change in apparent frequency of a wave due to relative motion of source and observer."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The general formula for apparent frequency in Doppler effect includes velocities of source, observer, and medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When the source of sound moves towards a stationary observer, the apparent frequency increases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When the source of sound moves away from a stationary observer, the apparent frequency decreases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When the observer moves towards a stationary source of sound, the apparent frequency increases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When the observer moves away from a stationary source of sound, the apparent frequency decreases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If both source and observer move towards each other, the apparent frequency is maximum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If both source and observer move away from each other, the apparent frequency is minimum."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The Doppler effect for sound waves is asymmetric because the wave speed depends on the medium properties."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The Doppler effect for light waves is symmetric because the speed of light in vacuum is constant."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Redshift in the spectrum of light from a star indicates that the star is moving away from Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Blueshift in the spectrum of light from a star indicates that the star is moving towards Earth."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The wind speed adds to the sound velocity if wind blows in direction of sound propagation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Shock waves are produced when the speed of the source exceeds the speed of sound in the medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Mach number is the ratio of the speed of the source to the speed of sound."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A sonic boom is an explosive sound heard when a supersonic aircraft passes overhead."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a standing wave, all particles in a loop vibrate in phase with each other."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Particles in adjacent loops of a standing wave vibrate in opposite phase or phase difference of pi."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a progressive wave, the phase changes continuously from point to point along the direction of propagation."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The energy of a wave is transmitted through the medium at the speed of the wave."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The wave intensity is defined as the average energy flowing per unit area per unit time."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The intensity of a spherical wave decreases as the inverse square of the distance from the source."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The intensity of a cylindrical wave decreases inversely with the distance from the source."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The amplitude of a spherical wave is inversely proportional to the distance from the source."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The amplitude of a cylindrical wave is inversely proportional to the square root of the distance."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Wavefront is the locus of all particles of the medium vibrating in the same phase."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The direction of wave propagation is always perpendicular to the wavefront at any point."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A point source of light or sound produces spherical wavefronts in an isotropic medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A line source of light or sound produces cylindrical wavefronts in an isotropic medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "At very large distances from a source, the wavefronts become planar wavefronts."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in solids is generally higher than in liquids and gases due to higher elasticity."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in steel is approximately fifteen times greater than in air."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in water is approximately four times greater than in air."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a gas, the speed of sound is independent of the frequency of the sound wave."
  } as ScienceFact,
  {
    category: "Physics",
    text: "When a sound wave enters from air to water, its frequency remains unchanged while wavelength increases."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The density of a gas decreases with increase in temperature, which increases the speed of sound."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The speed of sound in a gas is directly proportional to square root of gamma over molecular weight."
  } as ScienceFact,
  {
    category: "Physics",
    text: "For a mixture of gases, the effective molecular weight and gamma must be calculated to find sound speed."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Pitch is the subjective sensation of sound that depends primarily on the frequency of the wave."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Loudness is the subjective sensation of sound that depends on the intensity and sensitivity of the ear."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Quality or timbre of sound allows us to distinguish between notes of same pitch and loudness."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The quality of a musical sound depends on the number and relative intensities of overtones present."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The decibel scale is a logarithmic scale used to measure the intensity level of sound."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The threshold of hearing corresponds to a sound intensity of ten raised to minus twelve Watts per square meter."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A sound level of zero decibels corresponds to the threshold of human hearing."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A sound level of one hundred and twenty decibels represents the threshold of pain for human ears."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Reverberation is the persistence of sound in a closed hall due to multiple reflections from walls."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Sabine's formula relates the reverberation time of a hall to its volume and total absorption."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The optimum reverberation time for a lecture hall is around zero point five to one second."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Echo is heard when the reflected sound reaches the ear after at least zero point one seconds."
  } as ScienceFact,
  {
    category: "Physics",
    text: "To hear a distinct echo in air, the minimum distance of reflecting surface must be seventeen meters."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Ultrasonic waves are sound waves with frequencies greater than twenty kilohertz, which humans cannot hear."
  } as ScienceFact,
  {
    category: "Physics",
    text: "Infrasonic waves are sound waves with frequencies less than twenty Hertz, which humans cannot hear."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The natural frequency of a stretched string can be increased by increasing the tension of the string."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A wave pulse is a localized disturbance that travels through a medium without repeating."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase of a wave particle increases by two pi when the time increases by one time period."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The phase of a wave particle increases by two pi when the distance increases by one wavelength."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The wave velocity is equal to the product of frequency and wavelength in any homogeneous medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In an open organ pipe, the third harmonic is also called the second overtone of vibration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "In a closed organ pipe, the fifth harmonic is also called the second overtone of vibration."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If two tuning forks are sounded together, the number of beats heard per second is their frequency difference."
  } as ScienceFact,
  {
    category: "Physics",
    text: "If the source of sound is moving faster than sound speed, the Doppler equation does not apply directly."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A transverse wave on a string does not involve pressure changes in the surrounding air medium."
  } as ScienceFact,
  {
    category: "Physics",
    text: "A longitudinal sound wave in a gas involves alternate adiabatic compressions and rarefactions of the gas."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The energy density of a progressive wave is proportional to the square of its amplitude and frequency."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The nodes of a standing wave are positions of maximum pressure change and zero displacement."
  } as ScienceFact,
  {
    category: "Physics",
    text: "The antinodes of a standing wave are positions of zero pressure change and maximum displacement."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "One mole of any substance contains exactly 6.02214076 times 10 to the power of 23 elementary entities."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Significant figures in a measurement include all certain digits plus one first uncertain digit."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The law of conservation of mass states that matter can neither be created nor destroyed in chemical reactions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Joseph Proust formulated the law of definite proportions, stating a compound always contains elements in fixed weight ratio."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The law of multiple proportions states elements combine in small whole number ratios to form multiple compounds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gay Lussac's law of gaseous volumes states gases combine or are produced in simple ratio by volume at constant temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Avogadro's law states equal volumes of all gases under identical temperature and pressure contain an equal number of molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Empirical formula represents the simplest whole number ratio of various atoms present in a compound."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Molecular formula shows the exact number of different types of atoms present in a molecule of a compound."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Limiting reagent is the reactant that is completely consumed first and limits the amount of product formed in reaction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Molarity is defined as the number of moles of solute dissolved in one litre of the solution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Molality is defined as the number of moles of solute present per kilogram of the solvent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Mole fraction is the ratio of number of moles of a component to the total number of moles present."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Mass percent is calculated as the mass of solute divided by the total mass of solution multiplied by hundred."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dalton's atomic theory proposed that matter consists of indivisible atoms and all atoms of an element are identical."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The average atomic mass of an element is calculated by considering the relative abundance of its isotopes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "One atomic mass unit is defined as a mass exactly equal to one-twelfth of the mass of carbon-twelve atom."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Stoichiometry deals with the calculation of masses and volumes of reactants and products involved in a chemical reaction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dilution equation M1V1 equals M2V2 relates molarities and volumes before and after diluting a solution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Molality of a solution is independent of temperature changes because mass does not vary with temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Molarity of a solution changes with temperature because the volume of solution is temperature dependent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The law of reciprocal proportions is illustrated by combinations of three different elements forming three distinct compounds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pure substances contain only one type of constituent particles which can be either atoms or molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Mixtures can be classified as homogeneous or heterogeneous based on the uniformity of their composition."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Under standard temperature and pressure conditions, one mole of an ideal gas occupies exactly twenty-two point seven litres."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Standard temperature is defined as zero degrees Celsius and standard pressure is defined as one bar."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Millikan's oil drop experiment determined the charge of a single electron to be negative one point six times ten power minus nineteen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Scientific notation expresses numbers as a value between one and ten multiplied by a power of ten."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Precision refers to the closeness of various measurements for the same quantity, while accuracy is agreement with true value."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Democritus and other ancient philosophers first proposed that matter is composed of extremely small indivisible particles."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The mass of one mole of water is approximately eighteen point zero two grams."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Equivalent weight of an element is the mass which combines with or displaces eight parts by mass of oxygen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Normality is defined as the number of gram equivalents of solute dissolved per litre of solution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The number of significant figures in zero point zero zero five two is two."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The law of conservation of mass was experimentally verified by Lavoisier by heating mercury in air."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Atoms of different elements that possess the same mass number but different atomic numbers are called isobars."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Isotopes are atoms of the same element having identical atomic numbers but different mass numbers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Stochiometric coefficients represent the number of molecules or moles taking part in a chemical reaction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The prefix femto represents a factor of ten to the power of negative fifteen in the metric system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Parts per million is used to express concentration when a solute is present in trace quantities."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gram atomic mass is the mass of one mole of atoms of an element expressed in grams."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A heterogeneous mixture does not have a uniform composition throughout its mass and has visible boundaries."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A homogeneous mixture has a uniform composition throughout and its components cannot be seen separately."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The SI unit of luminous intensity is the candela, which is one of the seven base SI units."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The SI unit of thermodynamic temperature is the Kelvin, which does not use a degree symbol."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The prefix pico represents a factor of ten to the power of negative twelve in measurements."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Mass is the measure of the quantity of matter in an object, whereas weight is gravitational force."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Density is an intensive property defined as mass per unit volume of a substance."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The atomic mass of carbon-twelve is used as the standard reference for determining relative atomic masses."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Percentage composition of an element is the mass of that element in one mole of compound divided by molar mass times hundred."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The mole is the SI unit of amount of substance, established to count particles in large quantities."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chemical equations must be balanced to satisfy the law of conservation of mass in chemical reactions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The relationship between molarity and molality involves the density of the solution and molar mass of solute."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Equal volumes of different gases at the same temperature and pressure contain the same number of molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Significant figures rules state that trailing zeros in a number without a decimal point are not significant."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The law of definite proportions is also known as the law of constant composition."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dalton's atomic theory failed to explain the laws of gaseous volumes proposed by Gay Lussac."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Compound is a substance formed when two or more atoms of different elements combine in fixed ratio."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Element is a pure substance consisting of only one type of atom and cannot be broken simpler."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Molar volume of any ideal gas at standard temperature and pressure is twenty-two point four litres."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Stoichiometric calculations assume that reactants are completely converted into products without side reactions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cathode rays consist of negatively charged particles called electrons, which originate from the cathode."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Thomson's model of atom proposed that the positive charge is uniformly distributed with electrons embedded in it."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Rutherford's alpha particle scattering experiment led to the discovery of the small, dense, positively charged atomic nucleus."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The atomic number of an element is equal to the number of protons in its nucleus."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The mass number is the sum of the number of protons and neutrons in the nucleus."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electromagnetic radiation exhibits both wave-like and particle-like properties, known as dual behavior."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Planck's quantum theory states that electromagnetic energy is absorbed or emitted in discrete packets called quanta."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The energy of a quantum is directly proportional to its frequency, expressed by the equation E equals h nu."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Photoelectric effect is the ejection of electrons from a metal surface when light of suitable frequency shines on it."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Threshold frequency is the minimum frequency of light required to cause the ejection of photoelectric electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bohr's model of hydrogen atom assumes that electrons revolve in specific non-radiating circular orbits around the nucleus."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The angular momentum of an electron in Bohr's orbit is quantized and is an integral multiple of h over two pi."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Rydberg formula calculates the wavelengths of spectral lines in the hydrogen spectrum for different transition states."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lyman series of hydrogen spectrum corresponds to electronic transitions from outer orbits to the first orbit."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Balmer series lies in the visible region of the electromagnetic spectrum and transitions to the second orbit."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Paschen series corresponds to transitions of electrons to the third energy level of the hydrogen atom."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Brackett series corresponds to electronic transitions from higher energy levels to the fourth orbit of hydrogen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pfund series occurs when electrons transition from higher energy levels to the fifth orbit of hydrogen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "De Broglie proposed that all moving material particles possess wave properties, with wavelength h divided by momentum."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Heisenberg's uncertainty principle states it is impossible to determine simultaneously the exact position and momentum of electron."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Schrodinger wave equation is the fundamental equation of quantum mechanics describing electron behavior in terms of wavefunctions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Wavefunction psi has no physical significance, but its square represents the probability density of finding electron."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Principal quantum number n determines the size and energy of the electron orbit or shell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Azimuthal quantum number l defines the three dimensional shape of the orbital and subshell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Magnetic quantum number m describes the spatial orientation of the orbital relative to standard coordinate axes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Spin quantum number s describes the intrinsic spin orientation of an electron, taking values plus or minus half."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aufbau principle states that orbitals are filled with electrons in the order of increasing energy levels."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pauli exclusion principle states that no two electrons in an atom can have the same four quantum numbers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hund's rule of maximum multiplicity states orbital pairing of electrons begins only when each orbital is singly occupied."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Orbitals with the same energy are called degenerate orbitals, such as the three p orbitals in a subshell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The number of radial nodes in an orbital is calculated using the formula n minus l minus one."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The number of angular nodes in any given atomic orbital is equal to the azimuthal quantum number l."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Total number of nodes in an orbital is the sum of radial and angular nodes, equal to n minus one."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electronic configuration of chromium is exceptional because half-filled d subshells have extra stability due to symmetry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electronic configuration of copper is exceptional because fully filled d subshells are lower in energy and more stable."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The maximum number of electrons that can be accommodated in any shell is given by two n squared."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The wave nature of electrons was experimentally verified by Davisson and Germer through electron diffraction experiments."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "An orbital is a three-dimensional region of space around the nucleus where probability of finding electron is maximum."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boundary surface diagrams of s orbitals are spherical, while those of p orbitals are dumbbell shaped."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The d orbitals have double dumbbell shapes, except for the d z squared orbital which has a doughnut shape."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Black body radiation is the thermal electromagnetic radiation within or surrounding a body in thermodynamic equilibrium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Line spectrum of atoms is also called atomic fingerprint because each element has a unique emission line spectrum."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Energy of an electron in hydrogen atom is negative because of the attractive force between nucleus and electron."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Effective nuclear charge is the net positive charge experienced by an electron in a multi-electron atom."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Shielding effect refers to the decrease in attractive force of nucleus on outer electrons due to inner electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The energy of an orbital in a multi-electron atom depends on both principal and azimuthal quantum numbers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "For orbitals with the same value of n plus l, the orbital with lower n value has lower energy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Positron is the antiparticle of electron having the same mass but opposite electrical charge of plus one."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Neutrons were discovered by James Chadwick in nineteen thirty-two by bombarding beryllium with alpha particles."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "X-rays are electromagnetic radiations of short wavelength produced when high-speed electrons strike a metal target."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The charge-to-mass ratio of cathode ray particles is independent of the nature of gas in tube."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Anode rays consist of positively charged gaseous ions formed by the ionization of gas inside discharge tube."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The mass of a proton is approximately one thousand eight hundred and thirty-six times that of an electron."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Isoelectronic species are atoms, molecules, or ions that contain the exact same number of electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Isotones are nuclides that have the same number of neutrons but different number of protons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The magnetic moment of an atom or ion is calculated using the spin-only formula based on unpaired electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Zeeman effect is the splitting of spectral lines of atoms in the presence of strong magnetic field."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Stark effect is the splitting of atomic spectral lines in the presence of strong electric field."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dual nature of light was first proposed by Albert Einstein to explain photoelectric effect and diffraction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The probability of finding an electron at a node in any atomic orbital is exactly zero."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electron spin is not a physical rotation but an intrinsic quantum property representing angular momentum."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Intermolecular forces are forces of attraction and repulsion between interacting particles, excluding covalent and ionic bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dispersion forces or London forces exist between temporary dipole and induced dipole in nonpolar molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dipole-dipole forces act between molecules possessing permanent dipole moments, such as hydrogen chloride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dipole-induced dipole forces operate between polar molecules having permanent dipoles and nonpolar molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogen bonding is a special case of dipole-dipole interaction between hydrogen and highly electronegative elements."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Thermal energy is the measure of average kinetic energy of particles and is responsible for movement."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boyle's law states that at constant temperature, the volume of a fixed mass of gas is inversely proportional to pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Charles's law states that at constant pressure, volume of a fixed mass of gas is directly proportional to absolute temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gay-Lussac's law states that at constant volume, pressure of a fixed mass of gas is directly proportional to temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Avogadro's law states that equal volumes of all gases under identical conditions contain equal number of molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Absolute zero is the theoretical temperature at which the volume of an ideal gas becomes zero."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ideal gas equation PV equals nRT combines Boyle's, Charles's, and Avogadro's laws into one single relationship."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Universal gas constant R represents work done per mole per Kelvin and has different values based on units."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dalton's law of partial pressures states total pressure of non-reacting gas mixture equals sum of partial pressures of gases."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Partial pressure of a gas in a mixture is equal to its mole fraction multiplied by total pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aqueous tension is the vapor pressure of water and must be subtracted from total pressure to get dry gas pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Graham's law of diffusion states that the rate of diffusion of gas is inversely proportional to square root of density."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Kinetic molecular theory of gases assumes gas molecules are point masses with negligible volume compared to container."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The average kinetic energy of gas molecules is directly proportional to the absolute temperature of the gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Maxwell-Boltzmann distribution describes the distribution of molecular speeds among gas molecules at a given temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Root mean square speed is the square root of the average of the squares of molecular speeds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Average speed is the arithmetic mean of the speeds of all molecules present in a gas sample."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Most probable speed is the speed possessed by the maximum fraction of gas molecules at constant temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Real gases deviate from ideal behavior because of intermolecular attraction forces and finite volume of gas molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Compressibility factor Z is the ratio of product PV to nRT, indicating deviation from ideal gas behavior."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "For an ideal gas, the compressibility factor Z is exactly equal to one at all temperatures and pressures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "At low pressures and high temperatures, real gases show behavior close to that of ideal gases."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boyle temperature is the temperature at which a real gas obeys ideal gas law over appreciable range of pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Van der Waals equation modifies ideal gas law by introducing correction terms for pressure and volume."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Van der Waals constant a is a measure of magnitude of intermolecular attractive forces within the gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Van der Waals constant b represents the effective co-volume or excluded volume of gas molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Liquefaction of gases occurs when intermolecular forces hold molecules close enough together through cooling and compression."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Critical temperature is the maximum temperature above which a gas cannot be liquefied, regardless of applied pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Critical pressure is the minimum pressure required to liquefy a gas at its critical temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Critical volume is the volume occupied by one mole of a gas at its critical temperature and pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Liquid state possesses definite volume but no definite shape, taking the shape of the container it occupies."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Vapor pressure is the pressure exerted by vapors in equilibrium with liquid at a constant temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boiling point is the temperature at which the vapor pressure of liquid equals the external atmospheric pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Standard boiling point is the boiling temperature when the external pressure is exactly one bar."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Normal boiling point is the temperature at which vapor pressure of liquid is equal to one atmosphere."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Surface tension is the force acting per unit length perpendicular to line drawn on liquid surface."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Viscosity is a measure of resistance of a liquid to flow, arising from internal friction between liquid layers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Viscosity coefficient decreases with increase in temperature because kinetic energy overcomes intermolecular attractive forces."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Spherical shape of liquid drops is due to surface tension, which minimizes the surface area of liquid."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Liquid rises in a capillary tube when adhesive forces between liquid and glass exceed cohesive forces of liquid."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Laminar flow describes the regular, smooth flow of liquid layers sliding over one another in parallel paths."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Liquid crystals possess properties between those of conventional liquids and solid crystals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Compressibility is the measure of relative volume change of fluid or solid in response to pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gay-Lussac's law explains why pressure inside automobile tires increases significantly during hot summer days."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gas molecules undergo elastic collisions with each other and with walls of container without energy loss."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Supercritical fluid is substance at temperature and pressure above critical point where gas and liquid phases merge."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "System is the specific part of universe under thermodynamic study, and surroundings constitute rest of the universe."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Open system can exchange both matter and energy with its surroundings, like water in an open beaker."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Closed system can exchange energy but not matter with its surroundings, like water in a sealed container."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Isolated system cannot exchange either matter or energy with its surroundings, like liquid in a thermos flask."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "State functions depend only on the initial and final states of system, not on path taken."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Path functions depend on the actual path followed during a thermodynamic process, such as heat and work."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Intensive properties are independent of the amount of substance present in the system, like temperature and density."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Extensive properties depend on the quantity or mass of matter present in the system, like volume and enthalpy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "First law of thermodynamics states energy can neither be created nor destroyed, only transformed from one form to another."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Internal energy is the sum of all microscopic forms of energy present within a thermodynamic system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Heat absorbed at constant volume is equal to the change in internal energy of the system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Heat absorbed at constant pressure is equal to the change in enthalpy of the system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Enthalpy is defined as the sum of internal energy and the product of pressure and volume."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Enthalpy change delta H is related to internal energy change delta U by delta H equals delta U plus delta nRT."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Exothermic reactions release heat to the surroundings, resulting in a negative value for enthalpy change."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Endothermic reactions absorb heat from the surroundings, resulting in a positive value for enthalpy change."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Heat capacity is the amount of heat required to raise the temperature of system by one degree Celsius."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Specific heat capacity is heat required to raise temperature of one gram of substance by one Kelvin."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Molar heat capacity is the amount of heat required to raise the temperature of one mole of substance."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Relation Cp minus Cv equals R holds true for one mole of an ideal gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hess's law of constant heat summation states total enthalpy change for reaction is same whether it occurs in one or more steps."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Enthalpy of neutralization of strong acid and strong base is constant and equal to negative fifty-seven point one kilojoules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lattice enthalpy is the energy required to completely separate one mole of solid ionic compound into gaseous ions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Born-Haber cycle is an indirect method used to calculate the lattice enthalpy of ionic crystals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Spontaneous process is an irreversible process that occurs on its own without help of external agency."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Entropy is a thermodynamic measure of the molecular disorder or randomness within a system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Second law of thermodynamics states entropy of the universe increases in any spontaneous process."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gibbs energy change delta G relates enthalpy and entropy changes by equation delta G equals delta H minus T delta S."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "For a spontaneous process at constant temperature and pressure, the Gibbs free energy change must be negative."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "If Gibbs free energy change is positive, the reaction is non-spontaneous in the forward direction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Standard enthalpy of formation is enthalpy change when one mole of compound is formed from its elements in standard states."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Standard enthalpy of elements in their most stable reference state is arbitrarily assumed to be zero."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Reversible process is conducted infinitesimally slowly so that system remains in virtual equilibrium with surroundings."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Irreversible processes occur rapidly and system does not maintain equilibrium state during the process."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Isothermal process is a thermodynamic process carried out at a constant temperature throughout."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Adiabatic process is a thermodynamic process in which no heat exchange occurs between system and surroundings."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Isobaric process is a thermodynamic process that takes place at constant pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Isochoric process is a thermodynamic process that takes place at constant volume."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Entropy change for a reversible process is heat absorbed reversibly divided by absolute temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Third law of thermodynamics states entropy of a perfectly crystalline substance is zero at absolute zero temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Work done in reversible expansion of ideal gas is maximum compared to irreversible expansion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bond enthalpy is the average energy required to break one mole of chemical bonds in gaseous molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Residual entropy is the entropy of a substance at absolute zero due to structural disorder."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The absolute entropy of any substance can be determined using the third law of thermodynamics."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Enthalpy of atomization is enthalpy change on breaking one mole of substance completely into gaseous atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Enthalpy of solution is enthalpy change when one mole of solute dissolves in specified amount of solvent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Entropy of a system increases during phase transitions from solid to liquid and liquid to gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Reversible processes are idealized paths because they require infinite time and do not generate entropy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Internal energy is a state function while work and heat are path functions in thermodynamics."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Enthalpy of sublimation is the enthalpy change for direct conversion of solid phase into gaseous phase."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bond dissociation enthalpy of diatomic molecules is equal to their atomization enthalpy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gibbs free energy is an intensive thermodynamic state function named after scientist Josiah Willard Gibbs."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Combustion reactions are always exothermic because they release heat and have negative enthalpy change."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chemical equilibrium is dynamic because forward and reverse reactions proceed at the exact same rate simultaneously."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Law of chemical equilibrium states ratio of product of active masses of products to reactants is constant."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Equilibrium constant Kc is expressed in terms of molar concentrations of reactants and products."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Equilibrium constant Kp is expressed in terms of partial pressures of gaseous reactants and products."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Kp and Kc are related by equation Kp equals Kc times RT raised to delta n."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Heterogeneous equilibrium involves reactants and products present in two or more different physical phases."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Concentrations of pure solids and pure liquids are taken as unity in equilibrium constant expressions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A large value of equilibrium constant Kc indicates that reaction goes almost to completion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A small value of equilibrium constant Kc indicates that reaction barely proceeds in forward direction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Le Chatelier's principle states changing conditions of system at equilibrium shifts it to counteract the change."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of catalyst does not alter the equilibrium position, it only speeds up reaching equilibrium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of inert gas at constant volume has no effect on equilibrium of gaseous mixture."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of inert gas at constant pressure shifts equilibrium to side with more moles of gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Increasing temperature shifts equilibrium of exothermic reaction in backward direction to absorb heat."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Increasing temperature shifts equilibrium of endothermic reaction in forward direction to absorb heat."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Increasing pressure shifts equilibrium of gaseous system to the side with fewer moles of gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Relationship between standard Gibbs energy and equilibrium constant is given by delta G standard equals minus RT ln K."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electrolytes are substances that conduct electricity in aqueous solution or molten state due to ionization."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Strong electrolytes ionize almost completely in aqueous solutions, whereas weak electrolytes ionize only partially."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Arrhenius acid is a substance that dissociates in water to give hydrogen ions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Arrhenius base is a substance that dissociates in water to give hydroxide ions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bronsted-Lowry acid is a proton donor, while Bronsted-Lowry base is a proton acceptor."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Conjugate acid-base pair differs only by a single proton, like water and hydronium ion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lewis acid is an electron pair acceptor, whereas Lewis base is an electron pair donor."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "pH is defined as negative logarithm to the base ten of hydronium ion concentration."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ionic product of water Kw is product of hydrogen and hydroxide ion concentrations, constant at given temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "At twenty-five degrees Celsius, value of ionic product of water Kw is one times ten power minus fourteen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Buffer solution resists change in pH upon addition of small amounts of acid or base."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acidic buffer is a mixture of weak acid and its salt with a strong base."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Basic buffer is a mixture of weak base and its salt with a strong acid."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Henderson-Hasselbalch equation calculates pH of buffer solutions from concentrations of acid, base, and salt."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Common ion effect is suppression of degree of dissociation of weak electrolyte by adding strong electrolyte with common ion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Solubility product Ksp is product of concentrations of ions in saturated solution raised to stoichiometric coefficients."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Salt hydrolysis is reaction of cation or anion of salt with water to produce acidity or alkalinity."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Salt of strong acid and strong base does not undergo hydrolysis, resulting in neutral pH."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "pH of salt of weak acid and strong base is greater than seven due to anionic hydrolysis."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "pH of salt of strong acid and weak base is less than seven due to cationic hydrolysis."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Precipitation occurs when the ionic product of a salt exceeds its solubility product constant."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ostwald's dilution law states degree of dissociation of weak electrolyte is inversely proportional to square root of concentration."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Polyprotic acids dissociate in successive steps, each step having a progressively smaller ionization constant."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Amphoteric substances can act as both acid and base depending on the reaction environment."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Autoionization of water is reaction where two water molecules produce hydronium and hydroxide ions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Degree of ionization of weak electrolyte increases with dilution until it reaches limit at infinite dilution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The pH of human blood is maintained around seven point four by carbonate buffer system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Solubility of sparingly soluble salt decreases in presence of solute containing a common ion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Indicator is a weak organic acid or base that changes color within specific pH range."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The equivalence point of titration is reached when added titrant is stoichiometrically equal to analyte."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The end point of titration is experimental point where indicator changes color, signaling completion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Reaction quotient Q helps determine direction of reaction by comparing its value to equilibrium constant."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "If reaction quotient Q is greater than Kc, reaction proceeds in backward direction to reach equilibrium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "If reaction quotient Q is less than Kc, reaction proceeds in forward direction to reach equilibrium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "If reaction quotient Q equals Kc, the system is at equilibrium and no shift occurs."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dynamic equilibrium can only be achieved in a closed system where reactants and products cannot escape."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Le Chatelier's principle is used in Haber's process to maximize ammonia yield by adjusting pressure and temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Autoprotolysis constant of water Kw increases with increase in temperature due to endothermic nature of ionization."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lewis base must possess at least one lone pair of electrons to donate to Lewis acid."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrolysis constant Kh of salt of weak acid and strong base is Kw divided by Ka."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Solubility product expression is applicable only to saturated solutions of sparingly soluble salts."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acidic indicator changes its color depending on the concentration of hydrogen ions in the solution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "For a gaseous reaction where delta n is zero, Kp is equal to Kc."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The pH of a neutral solution at ninety degrees Celsius is less than seven due to Kw increase."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Buffer capacity is a measure of efficiency of buffer solution to resist change in pH."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxidation is defined as loss of electrons, while reduction is defined as gain of electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxidizing agent or oxidant is a substance that gains electrons and undergoes reduction in reaction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Reducing agent or reductant is a substance that loses electrons and undergoes oxidation in reaction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Redox reaction is a chemical reaction in which oxidation and reduction take place simultaneously."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxidation number represents the charge an atom would have if all bonds were completely ionic."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The oxidation number of an element in its free or uncombined elemental state is zero."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "For monoatomic ions, the oxidation number is equal to the net charge on the ion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxidation number of oxygen is usually negative two, except in peroxides where it is negative one."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxidation number of hydrogen is positive one when bonded to nonmetals, and negative one in metal hydrides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fluorine always has an oxidation number of negative one in all of its chemical compounds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The algebraic sum of oxidation numbers of all atoms in a neutral molecule must be zero."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The algebraic sum of oxidation numbers of all atoms in a polyatomic ion equals charge of ion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Displacement redox reaction occurs when an atom or ion in compound is replaced by ion of another element."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Combination redox reaction is a reaction where two elements combine to form a single compound."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Decomposition redox reaction is a reaction where a compound breaks down into two or more elements."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Disproportionation is a redox reaction where the same substance is oxidized and reduced simultaneously."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fractional oxidation state occurs when atoms of same element in compound have different individual oxidation numbers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ion-electron method balances redox reactions by splitting chemical equation into oxidation and reduction half-reactions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxidation number method balances redox equations by equating total increase and decrease in oxidation numbers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electrochemical cell is device that converts chemical energy of redox reaction into electrical energy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Galvanic cell consists of two half-cells connected by salt bridge to allow ion flow."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Anode is the electrode where oxidation takes place and carries negative charge in galvanic cell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cathode is the electrode where reduction takes place and carries positive charge in galvanic cell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Salt bridge contains inert electrolyte in agar gel to maintain electrical neutrality of half-cells."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electrode potential is the potential difference between electrode and electrolyte solution at equilibrium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Standard electrode potential is measured at twenty-five degrees Celsius, one molar concentration, and one bar pressure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Standard hydrogen electrode acts as reference electrode with standard electrode potential defined as zero volts."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electrochemical series is arrangement of electrodes in order of increasing standard reduction potentials."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A substance with higher standard reduction potential acts as a stronger oxidizing agent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A substance with lower standard reduction potential acts as a stronger reducing agent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cell potential is difference between reduction potentials of cathode and anode, calculated as E cathode minus E anode."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Redox titration involves determination of concentration of analyte using standard solution of oxidizing or reducing agent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Potassium permanganate acts as self-indicator in redox titrations because of its intense purple color."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Starch is used as indicator in iodometric titrations, forming a deep blue complex with iodine."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Daniell cell is a specific galvanic cell utilizing copper and zinc electrodes in their sulfate solutions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electromotive force is the maximum potential difference between two electrodes when no current flows."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Feasibility of redox reaction depends on cell potential, which must be positive for spontaneous reaction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Standard Gibbs free energy change is related to standard cell potential by formula delta G equals minus nFE."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Corrosion is electrochemical process where metals are oxidized by environmental agents like oxygen and moisture."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Rusting of iron is redox process where iron is oxidized to hydrated ferric oxide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sacrificial protection prevents corrosion of iron by coating it with more reactive metal like zinc."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electrolytic cell uses external electrical energy to drive non-spontaneous redox chemical reactions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Faraday's first law of electrolysis states mass of substance liberated at electrode is proportional to charge passed."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Faraday's second law states masses of substances liberated by same charge are proportional to equivalent weights."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A redox couple consists of oxidized and reduced forms of a substance taking part in half-reaction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In redox reactions, oxidation number of reducing agent increases while that of oxidizing agent decreases."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Standard hydrogen electrode contains platinum electrode coated with platinum black immersed in one molar acid solution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The salt bridge prevents diffusion of electrolytes from one half-cell to another while maintaining electrical contact."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Higher negative standard reduction potential indicates stronger reducing power and greater tendency to lose electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Daniell cell has cell potential of one point one volts under standard state conditions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "During electrolysis, cations move towards cathode for reduction while anions move towards anode for oxidation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bleaching action of chlorine is due to its strong oxidizing property in presence of moisture."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Mendeleev's periodic law states that physical and chemical properties of elements are periodic functions of their atomic weights."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The modern periodic law states that physical and chemical properties of elements are periodic functions of their atomic numbers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The IUPAC nomenclature for elements with atomic numbers greater than 100 uses roots derived directly from atomic numbers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "An element with atomic number 119 would belong to Group 1 of the periodic table and be an alkali metal."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In the modern periodic table, horizontal rows are called periods and vertical columns are called groups."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The seventh period of the periodic table is incomplete and contains radioactive elements belonging to actinides and transactinides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Elements of Group 18 are called noble gases because they have completely filled valence shells and exhibit low reactivity."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Transition elements have partially filled d-orbitals in their ground state or in common oxidation states and occupy Groups 3-12."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Inner transition elements consist of lanthanides and actinides, which correspond to the filling of 4f and 5f orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The atomic radius of elements generally decreases across a period due to increase in effective nuclear charge."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Down a group, atomic radius increases because new energy levels or shells are added, shielding outer electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The ionic radius of isoelectronic species decreases with the increase in nuclear charge because nucleus pulls electrons more strongly."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cations are always smaller than their parent atoms because they have fewer electrons but the same nuclear charge."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Anions are always larger than their parent atoms because electron-electron repulsion increases without any increase in nuclear charge."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ionization enthalpy is the energy required to remove an electron from an isolated gaseous atom in ground state."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The first ionization enthalpy generally increases across a period because effective nuclear charge increases and atomic size decreases."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Down a group, the first ionization enthalpy decreases as atomic size increases and valence electrons are shielded."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The first ionization enthalpy of nitrogen is higher than that of oxygen due to stable half-filled 2p orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The first ionization enthalpy of beryllium is higher than boron because of stable, fully filled 2s subshell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Successive ionization enthalpies of an element always increase because it is harder to remove electrons from cationic species."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electron gain enthalpy is the enthalpy change when a gaseous atom gains an electron to form a negative ion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Halogens have the most negative electron gain enthalpies because they require only one electron to attain noble gas configuration."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxygen has less negative electron gain enthalpy than sulfur due to inter-electronic repulsion in compact 2p subshell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fluorine has less negative electron gain enthalpy than chlorine because of significant inter-electronic repulsion in small 2p orbital."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Noble gases have large positive electron gain enthalpies because the added electron must enter a higher principal energy shell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electronegativity is the qualitative measure of the ability of an atom to attract shared electron pairs in covalent bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electronegativity increases across a period and decreases down a group due to changes in atomic size and nuclear charge."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fluorine is the most electronegative element in the periodic table, having a value of four on Pauling scale."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cesium is the least electronegative stable element in the periodic table, having a value of zero point seven."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The oxide of beryllium is amphoteric, while oxides of other Group 2 alkaline earth metals are basic in nature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The oxides of non-metals are generally acidic, whereas the oxides of highly electropositive metals are strongly basic."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The diagonal relationship is observed between certain elements of second and third periods due to similar ionic potential."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium exhibits a diagonal relationship with magnesium, resulting in similar chemical properties and thermal decomposition behaviors."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium shows a diagonal relationship with aluminum because both have similar charge-to-size ratios and polarising powers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boron shows a diagonal relationship with silicon, as both form volatile hydrides and acidic covalent oxides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Elements of Group 17 are called halogens because they form salts when reacted with metals of Group 1."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chalcogens are elements of Group 16, consisting of oxygen, sulfur, selenium, tellurium, and radioactive polonium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pnictogens are Group 15 elements, which include nitrogen, phosphorus, arsenic, antimony, bismuth, and synthetic moscovium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Representative elements or main group elements consist of s-block and p-block elements excluding noble gases."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The general electronic configuration of d-block elements is represented by (n-1)d^1-10 ns^0-2, showing variable oxidation states."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lanthanoids consist of fourteen elements from cerium to lutetium where the 4f subshell is progressively filled."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Actinoids consist of fourteen elements from thorium to lawrencium where the 5f subshell is progressively filled."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The atomic radius of gallium is smaller than aluminum because of poor shielding by ten d-electrons in gallium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The shielding effect of orbitals decreases in the order of s greater than p, d, and f orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In isoelectronic species, the species with the highest positive charge will have the smallest ionic radius."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In isoelectronic species, the species with the highest negative charge will have the largest ionic radius."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ionization enthalpy of transition elements increases less rapidly across a period compared to representative elements."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The IUPAC name for element 101 is Mendelevium, with the systematic name Unnilunium and symbol Md."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The IUPAC name for element 104 is Rutherfordium, with systematic name Unnilquadium and symbol Rf."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The valence of representative elements is generally equal to number of valence electrons or eight minus valence electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Metallic character decreases across a period because ionization enthalpy increases, making it harder to lose valence electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Non-metallic character decreases down a group because ionization enthalpy decreases, making it easier to lose valence electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The second ionization enthalpy of sodium is extremely high because it requires removing an electron from stable octet."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The second ionization enthalpy of magnesium is lower than sodium because magnesium cation attains noble gas configuration."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In the modern periodic table, helium is placed in Group 18 although its electronic configuration is 1s2."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogen is placed separately in periodic table because it resembles both alkali metals and halogens in chemical behavior."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The oxidation state of an element is the charge it appears to have in a chemical compound."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Transition metals show variable oxidation states because the energy difference between (n-1)d and ns orbitals is small."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The electronegativity values on Mulliken scale are higher than those on Pauling scale by factor of two point eight."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The periodic properties are directly related to the electronic configuration of elements and their atomic sizes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Effective nuclear charge is the net positive charge experienced by valence electrons, taking shielding into account."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Liquid elements at room temperature in the periodic table are mercury and bromine, along with cesium and gallium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Technetium is the lightest element in the periodic table that has no stable isotopes and is synthetically produced."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bismuth is the heaviest stable element in Group 15, showing weak metallic character compared to other members."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "An increase in principal quantum number results in larger orbitals, which contributes to increased atomic size down groups."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Inert pair effect is the reluctance of s-electrons to participate in bonding, observed in heavier p-block elements."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The electronegativity of hydrogen is two point two on the Pauling scale, which is close to phosphorus."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Semi-metals or metalloids in the periodic table show properties intermediate between those of metals and non-metals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Metalloids in the modern periodic table include boron, silicon, germanium, arsenic, antimony, tellurium, and polonium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Nitrogen has a positive electron gain enthalpy because of the stable, symmetrical half-filled p-subshell configuration."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lewis dot symbols represent valence electrons of an atom, helping to visualize bonding in molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "According to octet rule, atoms gain, lose, or share electrons to achieve eight valence electrons in shell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ionic bonds are formed by electrostatic attraction between oppositely charged ions created by transfer of electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lattice enthalpy is the energy required to separate one mole of solid ionic compound into gaseous ions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "High lattice energy and low ionization enthalpy favor the formation of stable ionic compounds in solid state."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Covalent bonds are formed by sharing of electron pairs between combining atoms to achieve stable configuration."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bond length is the equilibrium distance between nuclei of two bonded atoms in a molecule."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bond angle is the angle between orbitals containing bonding electron pairs around the central atom."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bond enthalpy is the amount of energy required to break one mole of bonds of a type."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bond order in a covalent bond is the number of shared electron pairs between two atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "For a given pair of atoms, higher bond order leads to shorter bond length and higher bond enthalpy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resonance occurs when a single Lewis structure cannot describe bonding in a molecule, requiring multiple structures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The resonance hybrid represents the actual molecule, having lower energy than any individual contributing resonance structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dipole moment is the product of charge and distance between centers of positive and negative charges."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dipole moment is a vector quantity, representing the polar character of a covalent bond in a molecule."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A molecule like carbon dioxide is non-polar because individual bond dipoles cancel each other due to linear geometry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Water has a bent structure, resulting in a net dipole moment because bond dipoles do not cancel out."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon tetrachloride is non-polar because individual carbon-chlorine bond dipoles cancel out in symmetrical tetrahedral geometry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fajan's rules state that small cation, large anion, and high charge increase covalent character of ionic bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cations with pseudo-noble gas configurations have greater polarizing power than those with noble gas configurations."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Valence Shell Electron Pair Repulsion theory predicts molecular geometry based on repulsion between electron pairs in valence shell."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The repulsive interactions decrease in the order: lone pair-lone pair, lone pair-bond pair, bond pair-bond pair."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Symmetrical molecules with no lone pairs have regular geometries, whereas presence of lone pairs causes distorted shapes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Methane has tetrahedral geometry with bond angles of one hundred nine point five degrees and zero lone pairs."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ammonia has trigonal pyramidal geometry with one lone pair, reducing the bond angle to one hundred seven degrees."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Water has bent geometry with two lone pairs, which reduces the bond angle to one hundred four point five degrees."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Phosphorus pentachloride has trigonal bipyramidal geometry, with axial bonds longer and weaker than equatorial bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sulfur hexafluoride has octahedral geometry with all sulfur-fluorine bond lengths equal and bond angles of ninety degrees."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Valence Bond Theory states that covalent bonds form by overlap of atomic orbitals containing electrons of opposite spins."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sigma bonds are formed by coaxial or end-to-end overlap of atomic orbitals, resulting in strong bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pi bonds are formed by lateral or sideways overlap of atomic orbitals, which is weaker than sigma overlap."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hybridization is the mixing of atomic orbitals of slightly different energies to form equivalent set of hybrid orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The shape of a molecule depends on the type of hybridization of central atom's valence orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium chloride features sp hybridization of beryllium, resulting in linear geometry with bond angle of one hundred eighty degrees."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boron trichloride features sp2 hybridization of boron, resulting in trigonal planar geometry with bond angles of one hundred twenty degrees."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In ethyne, each carbon atom undergoes sp hybridization, forming one sigma bond and two pi bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In ethene, each carbon atom undergoes sp2 hybridization, forming three sigma bonds and one pi bond."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Phosphorus pentachloride features sp3d hybridization of phosphorus, giving trigonal bipyramidal geometry with two types of bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sulfur hexafluoride features sp3d2 hybridization of sulfur, resulting in symmetrical octahedral molecular geometry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Molecular Orbital Theory describes bonding by constructive and destructive interference of atomic wave functions to form molecular orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bonding molecular orbitals are formed by addition of wave functions and have lower energy than parent atomic orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Antibonding molecular orbitals are formed by subtraction of wave functions and have higher energy than parent atomic orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Non-bonding molecular orbitals contain electrons that do not participate in bonding and do not change energy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The Aufbau principle, Pauli exclusion principle, and Hund's rule apply to filling of molecular orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bond order is calculated as half the difference between number of bonding and antibonding electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A positive bond order indicates a stable molecule, while zero or negative bond order implies unstable molecule."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Diatomic oxygen is paramagnetic because it has two unpaired electrons in its degenerate antibonding pi molecular orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Diatomic nitrogen is diamagnetic and has a bond order of three, making it highly stable."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Helium molecule has a bond order of zero, which explains why diatomic helium does not exist."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogen bonding is the electrostatic attraction between hydrogen covalently bonded to electronegative atom and another electronegative atom."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Intermolecular hydrogen bonding occurs between different molecules, increasing boiling point and solubility of compounds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Intramolecular hydrogen bonding occurs within the same molecule, decreasing boiling point and solubility compared to intermolecular isomers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Water has high boiling point compared to hydrogen sulfide because of extensive intermolecular hydrogen bonding."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ice has lower density than water because hydrogen bonding forms a three-dimensional open cage-like structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The dipole moment of nitrogen trifluoride is less than ammonia because lone pair dipole opposes fluorine dipoles."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Formal charge of an atom in a polyatomic ion is the difference between valence electrons and assigned electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resonance stabilization energy is the difference in energy between actual resonance hybrid and lowest-energy resonance structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon-oxygen bond lengths in carbonate ion are equal because of resonance stabilization among three equivalent structures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Overlap of s-orbitals is always spherical, so s-s overlap can only form sigma bonds, never pi bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bonding in diborane involves three-center two-electron bonds, which represent electron-deficient bridging hydrogen interactions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In carbon monoxide, carbon-oxygen bond has triple bond character, showing high bond dissociation enthalpy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Overlapping of d-orbitals with p-orbitals can form d-pi p-pi bonds, which occur in transition metal complexes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The percentage s-character of hybrid orbitals determines electronegativity, with sp being more electronegative than sp2 and sp3."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Xenon difluoride has linear geometry with three lone pairs positioned equatorially to minimize electrostatic repulsions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Xenon tetrafluoride has square planar geometry with two lone pairs occupying axial positions of octahedral arrangement."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chlorine trifluoride has T-shaped molecular geometry because of repulsions from two lone pairs on chlorine."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bromine pentafluoride has square pyramidal geometry with one lone pair on central bromine atom."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dipole moment of ortho-nitrophenol is less than para-nitrophenol because of intramolecular hydrogen bonding in ortho isomer."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In liquid state, water molecules form hydrogen bonds with average lifetime of pico-seconds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bond enthalpy of hydrogen bond is generally much lower than covalent bond, ranging between ten and forty kilojoules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The bond angle in hydrogen sulfide is close to ninety degrees, indicating negligible hybridization of central atom."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The bond order of superoxide ion is one point five, and it exhibits paramagnetic behavior."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The bond order of peroxide ion is one, making it diamagnetic in nature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon dioxide has no net dipole moment, which confirms its symmetrical linear molecular geometry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Covalent character of lithium halides follows the order of lithium iodide greater than bromide, chloride, and fluoride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogen is the most abundant element in the universe, making up about seventy percent of total mass."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Protium, deuterium, and tritium are the three isotopes of hydrogen, differing in number of neutrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Tritium is a radioactive isotope of hydrogen that emits low-energy beta particles and has half-life of twelve years."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dihydrogen is prepared in laboratory by reaction of zinc granules with dilute hydrochloric acid or sodium hydroxide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Syngas or synthesis gas is a mixture of carbon monoxide and hydrogen, produced from coal gasification."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Water-gas shift reaction increases hydrogen production by reacting carbon monoxide with steam in presence of iron-chromium catalyst."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dihydrogen is used in Haber process to manufacture ammonia, which is essential for fertilizer production."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ionic hydrides are formed when hydrogen reacts with highly electropositive s-block metals except beryllium and magnesium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Covalent or molecular hydrides are formed by p-block elements and are classified as electron-deficient, electron-precise, or electron-rich."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Diborane is an electron-deficient hydride that does not have enough electrons to write its Lewis structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Methane is an electron-precise hydride with tetrahedral geometry, containing exact number of electrons for bonding."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ammonia, water, and hydrogen fluoride are electron-rich hydrides with lone pairs on their central atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Metallic or interstitial hydrides are formed by d-block and f-block elements, storing hydrogen in interstitial sites."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Water exhibits high specific heat, thermal conductivity, and surface tension due to extensive intermolecular hydrogen bonding."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Autoprotolysis of water involves self-ionization to form hydronium and hydroxide ions, showing its amphoteric nature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Temporary hardness of water is caused by presence of magnesium and calcium hydrogen carbonates in solution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Permanent hardness of water is caused by soluble sulfates and chlorides of magnesium and calcium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Temporary hardness of water can be removed by boiling or by adding calculated amount of lime."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Calgon is sodium hexametaphosphate, which is used to remove permanent hardness of water by sequestering calcium ions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ion-exchange resin method removes both cations and anions to produce deionized or demineralized water."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogen peroxide is prepared industrially by auto-oxidation of two-ethylanthraquinol in presence of oxygen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogen peroxide has non-planar, open-book structure in both gas phase and solid phase."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogen peroxide acts as both oxidizing and reducing agent in acidic and basic media."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Heavy water is deuterium oxide, prepared by prolonged electrolysis of water and used as moderator in nuclear reactors."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dihydrogen can release more energy per gram upon combustion compared to gasoline, making it clean fuel."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogen is stored in metal alloys like nickel-lanthanum to minimize safety hazards associated with high-pressure gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The density of ice is maximum at four degrees Celsius because of cage-like structure of hydrogen bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Permutit is hydrated sodium aluminum silicate, which acts as inorganic ion-exchanger for softening hard water."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydroformylation of olefins with dihydrogen and carbon monoxide yields aldehydes, which are reduced to alcohols."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The bond dissociation enthalpy of hydrogen-hydrogen bond is the highest for single bond between two homonuclear atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogen peroxide decomposes slowly in presence of light, so it is stored in dark wax-lined bottles."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Strength of hydrogen peroxide is often expressed in terms of volume strength, indicating oxygen released on decomposition."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ten volume hydrogen peroxide solution means one milliliter of solution yields ten milliliters of oxygen gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium hydride is covalent polymeric solid, unlike other s-block hydrides which are ionic crystalline solids."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Interstitial hydrides are often non-stoichiometric compounds, such as lanthanum hydride with composition variable around two point seven."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Water-gas is produced by passing steam over red-hot coke at high temperatures around twelve hundred Kelvin."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Heavy water has higher boiling point, melting point, and viscosity compared to ordinary water."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Coal gasification is the process of producing syngas from coal using steam at high temperatures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Atomic hydrogen is produced by exciting dihydrogen at high temperature in electric arc, used for welding."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Tritium is present in nature in trace amounts, with one tritium atom per ten to the eighteenth protium atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Deuterium is obtained by electrolysis of water, showing slower reaction rate than protium due to isotope effect."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The dipole moment of hydrogen peroxide is two point one Debyes, which is higher than that of water."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Urea-hydrogen peroxide is a stable crystalline adduct used as safe source of hydrogen peroxide in laboratories."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pure hydrogen peroxide is pale blue syrupy liquid with melting point of minus zero point four degrees Celsius."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bleaching action of hydrogen peroxide is due to oxidation of coloring matter by nascent oxygen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrogenation of vegetable oils using nickel catalyst produces solid edible fats called vanaspati ghee."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrophilic properties of water make it excellent solvent for ionic and polar covalent substances."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The ionic product of water increases with temperature because self-ionization is endothermic process."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ortho and para hydrogen are two spin isomers of dihydrogen differing in nuclear spin alignments."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ortho-hydrogen has parallel nuclear spins, while para-hydrogen has antiparallel nuclear spins in diatomic molecule."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "At room temperature, ordinary dihydrogen consists of seventy-five percent ortho and twenty-five percent para isomer."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pure para-hydrogen can be obtained at low temperatures because it has lower energy state than ortho-hydrogen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sodium hydride reacts violently with water to release dihydrogen gas, which can ignite spontaneously."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Clark's method for removing temporary hardness utilizes calcium hydroxide, precipitating calcium carbonate and magnesium hydroxide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Demineralized water is free from all soluble mineral salts, obtained using cation and anion exchangers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Synthesis of methanol is achieved by reacting carbon monoxide and dihydrogen in presence of copper-zinc oxide catalyst."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The concentration of hydrogen peroxide is restricted in commercial applications due to its explosive decomposition."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydride gap refers to groups seven, eight, and nine of d-block, which do not form hydrides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Group six forms only chromium hydride, while groups seven, eight, and nine do not form hydrides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Interstitial hydrides have densities lower than parent metals because metal lattice expands upon hydrogen absorption."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Group 1 elements are alkali metals, having single valence s-electron and showing oxidation state of plus one."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Group 2 elements are alkaline earth metals, having two valence s-electrons and showing oxidation state of plus two."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkali metals have low ionization enthalpies which decrease down the group, making them highly electropositive."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkaline earth metals have higher ionization enthalpies than alkali metals due to smaller atomic size and higher nuclear charge."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium shows anomalous properties because of small size, high polarizing power, and absence of d-orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium and magnesium show diagonal relationship due to similar ionic sizes and high charge-to-size ratios."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkali metals impart characteristic colors to flame because outer electrons are excited and emit light upon returning."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium imparts crimson red color, sodium yellow, potassium violet, rubidium red-violet, and cesium blue color to flame."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkaline earth metals except beryllium and magnesium impart characteristic colors of apple green, brick red, and crimson to flame."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium and magnesium do not impart color to flame because of high ionization energy which prevents excitation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkali metals dissolve in liquid ammonia to give deep blue solutions that are conducting and paramagnetic."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The blue color of alkali metal-ammonia solutions is due to ammoniated electrons which absorb energy in visible region."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Concentrated solutions of alkali metals in liquid ammonia change color to bronze and become diamagnetic in nature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium forms only monoxide on heating in air, sodium forms peroxide, and heavier alkali metals form superoxides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium oxide is Li2O, sodium peroxide is Na2O2, and potassium superoxide is KO2, containing superoxide ion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkali metal superoxides are paramagnetic and colored because of presence of one unpaired electron in superoxide ion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Potassium superoxide is used in oxygen masks for space capsules because it absorbs carbon dioxide and releases oxygen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkali metal hydroxides are strong bases, dissolving in water with evolution of heat, except lithium hydroxide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium carbonate decomposes on heating to give lithium oxide and carbon dioxide due to low thermal stability."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkali metal carbonates and hydrogen carbonates are highly stable towards heat, but lithium carbonate decomposes easily."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sodium carbonate is manufactured by Solvay process, which utilizes ammonia, carbon dioxide, and sodium chloride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Solvay process cannot be used to prepare potassium carbonate because potassium hydrogen carbonate is highly soluble."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sodium hydroxide is manufactured electrolytically by Castner-Kellner cell using mercury cathode and graphite anode."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sodium hydrogen carbonate is baking soda, which decomposes on heating to release carbon dioxide gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Biological role of sodium involves transmission of nerve signals and regulating water balance in extracellular fluids."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Potassium ions are abundant inside cell fluids, activating enzymes and participating in oxidation of glucose."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sodium-potassium pump operates across cell membranes, maintaining concentration gradients essential for biological cell functions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkaline earth metals are less reactive than alkali metals because of higher ionization enthalpies and sublimation energies."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium hydroxide is amphoteric, reacting with both acids and bases, whereas other Group 2 hydroxides are basic."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Calcium oxide or quicklime is prepared by heating limestone in rotary kiln at high temperatures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Slaked lime is calcium hydroxide, formed by reaction of quicklime with water, used in whitewashing."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gypsum is calcium sulfate dihydrate, which loses water on heating to form plaster of Paris."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Plaster of Paris is calcium sulfate hemihydrate, which sets into hard mass when mixed with water."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cement is manufactured by heating mixture of clay and lime, containing silicates and aluminates of calcium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gypsum is added to cement to slow down the process of setting, allowing proper hardening of concrete."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Magnesium is essential constituent of chlorophyll, which is green pigment involved in photosynthesis in plants."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Calcium is present in bones and teeth as apatite, and is vital for blood clotting and muscle contraction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium chloride has chain structure in solid state, and forms dimer in vapor phase."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Monovalent sodium and potassium ions are essential for transmission of electrical signals in human nervous system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkaline earth metal carbonates are insoluble in water and decompose on heating to form metal oxides and carbon dioxide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydration enthalpy of s-block ions decreases with increase in ionic size, so lithium has highest hydration enthalpy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium salts are mostly hydrated, such as lithium chloride dihydrate, due to high hydration energy of lithium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkali metal halides have high melting points and are crystalline solids, prepared by reacting oxides with halogen acids."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium oxide is covalent and insoluble in water, whereas other alkaline earth metal oxides are ionic."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Solubility of alkaline earth metal sulfates decreases down the group because hydration enthalpy decreases faster than lattice enthalpy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Solubility of alkaline earth metal hydroxides increases down the group because lattice enthalpy decreases faster than hydration enthalpy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Calcium hydroxide reacts with chlorine gas to form bleaching powder, which is mixture of calcium hypochlorite and chloride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Quicklime reacts with silica to form calcium silicate slag, which is used in extraction of iron."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Strontium and barium salts impart crimson and apple green colors to flame, helping in qualitative analysis."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Magnesium ribbon burns with dazzling brilliant white light in air to form magnesium oxide and nitride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium exhibits diagonal relationship with aluminum, as both form fluoro complexes like tetrafluoroberyllate and hexafluoroaluminate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkaline earth metals form basic oxides except beryllium oxide which is amphoteric in nature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkaline earth metal nitrates decompose on heating to give metal oxide, nitrogen dioxide, and oxygen gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Suspension of slaked lime in water is called milk of lime, used in manufacturing sugar."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dead burnt plaster is anhydrous calcium sulfate, formed when gypsum is heated above three hundred ninety Kelvin."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Calcium carbonate is insoluble in water but dissolves in presence of carbon dioxide due to bicarbonate formation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium is the strongest reducing agent in aqueous solution due to its exceptionally high hydration enthalpy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cesium is used in photoelectric cells because of its very low ionization enthalpy and work function."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lithium hydride is stable at high temperatures and reacts with aluminum chloride to form lithium aluminum hydride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium forms covalent compounds because of high charge density which polarizes anions, according to Fajan's rules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sodium peroxide is pale yellow solid that reacts with water to yield sodium hydroxide and hydrogen peroxide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Potassium carbonate is prepared by LeBlanc process or other chemical pathways, but not by Solvay process."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Beryllium oxide dissolves in sodium hydroxide to form sodium beryllate, demonstrating its amphoteric character."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Calcium ions are necessary for maintaining regular beating of heart and transmission of neuromuscular signals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Magnesium ions act as cofactors for all enzymes utilizing adenosine triphosphate in phosphate transfer reactions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Group 13 elements belong to boron family, having general valence shell electronic configuration of ns2 np1."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Group 14 elements belong to carbon family, having general valence shell electronic configuration of ns2 np2."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The inert pair effect is the reluctance of ns2 electrons to participate in bonding, increasing down the groups."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In Group 13, the stability of plus one oxidation state increases down the group while plus three decreases."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In Group 14, the stability of plus two oxidation state increases down the group while plus four decreases."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Thallium plus one is more stable than thallium plus three due to prominent inert pair effect in thallium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lead plus two is more stable than lead plus four, making lead tetraacetate strong oxidizing agent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boron is non-metal and exists in many allotropic forms, having very high melting point due to icosahedral structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boron forms covalent compounds because its small size and high sum of first three ionization enthalpies prevent cation formation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aluminum exhibits plus three oxidation state and forms both covalent and ionic compounds depending on environment."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Borax is sodium tetraborate decahydrate, which forms alkaline solution in water and is used as flux."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Heating borax yields transparent glassy bead of sodium metaborate and boric anhydride, used in borax bead test."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Borax bead test identifies transition metal cations because they form characteristic colored metaborates in oxidizing flame."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Orthoboric acid is weak monobasic Lewis acid, which accepts hydroxide ion from water rather than donating proton."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Orthoboric acid has planar layer structure where boric acid units are joined by hydrogen bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Diborane is prepared by reaction of boron trifluoride with lithium aluminum hydride in diethyl ether."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Diborane has bridge structure with four terminal hydrogen atoms and two bridging hydrogen atoms forming three-center bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The bridging hydrogen bonds in diborane are called banana bonds, which are electron-deficient three-center two-electron bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Diborane reacts with ammonia to form adduct, which on heating gives inorganic benzene called borazine."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Borazine is isoelectronic and isostructural with benzene, having chemical formula B3N3H6 and polar B-N bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aluminum oxide is amphoteric, reacting with both hydrochloric acid and aqueous sodium hydroxide to form aluminates."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alum is double sulfate of monovalent and trivalent metals, used in purification of water and dyeing."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon exhibits unique catenation property because of its small size and high carbon-carbon bond enthalpy."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Catenation capacity decreases down Group 14 in the order of carbon, silicon, germanium, tin, while lead shows none."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Diamond has tetrahedral network structure with sp3 hybridized carbon atoms, making it extremely hard insulator."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Graphite has layered structure with sp2 hybridized carbon atoms, where free electrons make it good conductor."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fullerenes are allotropes of carbon prepared by heating graphite in electric arc under inert atmosphere."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Buckminsterfullerene is C60, containing twenty six-membered rings and twelve five-membered rings in soccer-ball structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon monoxide is highly poisonous gas because it binds to hemoglobin to form stable carboxyhemoglobin complex."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon dioxide is linear molecule with sp hybridized carbon, participating in photosynthesis and acting as greenhouse gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Silicon dioxide or silica is covalent network solid with tetrahedral SiO4 units sharing oxygen atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Quartz is crystalline form of silica, which exhibits piezoelectric properties used in modern watches."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Silicones are organosilicon polymers containing repeating R2SiO units, having high thermal stability and water repellency."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Silicates are compounds containing discrete or linked SiO4 tetrahedra, forming major part of earth's crust."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Zeolites are aluminosilicate minerals with three-dimensional open framework structures, used as shape-selective catalysts."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "ZSM-5 is zeolite catalyst used in petroleum industry to convert alcohols directly into gasoline."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon suboxide is C3O2, which is linear molecule containing cumulative double bonds and sp hybridized carbons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Orthoboric acid becomes strong acid in presence of cis-1,2-diols because stable chelate complexes are formed."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boron halides are monomeric planar molecules, acting as Lewis acids with acidity order of BI3 greater than BBr3, BCl3, BF3."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boron trifluoride is weaker Lewis acid than boron trichloride due to back-bonding between fluorine and boron orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aluminum chloride exists as dimer Al2Cl6 in vapor state and non-polar solvents, featuring bridging chlorine atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Tin tetrachloride is covalent liquid because of high polarising power of tin plus four cation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Silica gel is amorphous form of silicon dioxide, which is highly porous and used as desiccant."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lead monoxide is litharge or massicot, which is amphoteric oxide used in manufacturing lead glass."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Red lead is Pb3O4, which is mixed oxide of lead dioxide and lead monoxide, used in rust-resistant paints."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Silicones are prepared by hydrolysis of alkylchlorosilanes followed by polymerization of resulting silanols."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chain length of silicone polymers is controlled by adding trimethylchlorosilane which blocks reactive polymer ends."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Glass is supercooled liquid of silicates, manufactured by fusing silica with sodium carbonate and calcium carbonate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Borosilicate glass contains boron oxide, which gives it low thermal expansion coefficient and high chemical resistance."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ultramarines are naturally occurring or synthetic aluminosilicates containing sulfur anions, used as blue pigments."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Tin plague is the allotropic transformation of white metallic tin to grey tin powder at low temperatures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon tetrachloride does not undergo hydrolysis because carbon has no vacant d-orbitals to accept water lone pairs."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Silicon tetrachloride undergoes ready hydrolysis with water because silicon has vacant d-orbitals to accept electron pairs."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Germanium, tin, and lead form tetrahalides which are covalent, except lead tetrafluoride and tin tetrafluoride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boron is used in nuclear reactors as control rods because of high absorption capacity of boron-10 isotope for neutrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aluminum forms passivating oxide layer on its surface when reacted with concentrated nitric acid, preventing further reaction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Covalent character of Group 14 tetrahalides increases with decrease in electronegativity of halogens."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrolysis of silicon tetrachloride yields silicic acid, which on heating gives silicon dioxide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Silicones have high dielectric strength and are used as insulating materials in electrical motors."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Asbestos is naturally occurring fibrous silicate mineral that causes respiratory diseases upon long-term exposure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Talc is magnesium silicate mineral with sheet structure, which feels greasy and is used in cosmetics."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Feldspars are three-dimensional aluminosilicates containing alkali or alkaline earth metal cations in framework cavities."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Borax bead of cobalt cation in oxidizing flame is deep blue, due to cobalt metaborate formation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Orthoboric acid is prepared by acidifying aqueous solution of borax with hydrochloric or sulfuric acid."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Boron nitride is called inorganic graphite because it has layered structure similar to graphite with alternating boron and nitrogen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon forms covalent bonds using sp3, sp2, or sp hybridization depending on the number of attached groups."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In sp3 hybridization, carbon forms four sigma bonds with tetrahedral geometry and bond angles of 109.5 degrees."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In sp2 hybridization, carbon forms three sigma bonds and one pi bond with planar trigonal geometry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In sp hybridization, carbon forms two sigma bonds and two pi bonds with linear molecular geometry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electronegativity of carbon increases as s-character increases in the order sp3 less than sp2 less than sp."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The carbon-hydrogen bond in ethyne is more acidic than in ethene due to higher s-character of sp carbon."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sigma bonds are formed by axial overlap of orbitals, whereas pi bonds are formed by lateral overlap."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pi bonds are weaker than sigma bonds because of less effective lateral overlap of unhybridized p orbitals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A double bond is shorter and stronger than a single bond due to the presence of a pi bond."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A triple bond is shorter and stronger than a double bond because of two pi bonds present."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Functional groups are specific groups of atoms that determine the characteristic chemical properties of organic compounds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Homologous series consists of compounds containing the same functional group and differing by a CH2 unit."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Members of a homologous series show a regular gradation in physical properties like boiling and melting points."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Homologues can be prepared by similar chemical methods and exhibit very similar chemical reaction profiles."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fission of a covalent bond can occur by either homolytic cleavage or heterolytic cleavage mechanisms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Homolytic cleavage results in the formation of neutral, highly reactive chemical species called free radicals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Heterolytic cleavage results in one atom retaining the shared pair of electrons, forming ions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In heterolytic cleavage, the more electronegative atom takes the shared pair of electrons to form an anion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbocations are positively charged carbon species containing six valence electrons and behaving as electrophiles."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbanions are negatively charged carbon species containing eight valence electrons and behaving as nucleophiles."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The stability order of carbocations is tertiary greater than secondary greater than primary, due to inductive effect."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The stability order of alkyl free radicals is tertiary greater than secondary greater than primary."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The stability of carbanions follows the order primary greater than secondary greater than tertiary, reversing carbocation stability."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Inductive effect is the permanent polarization of a covalent bond caused by electronegativity differences."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electron-withdrawing groups exhibit minus I effect, whereas electron-releasing groups exhibit plus I effect."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Inductive effect decreases rapidly with distance and becomes almost negligible after three carbon atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electromeric effect is the temporary displacement of pi-electrons of a multiple bond towards one conjugated atom."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electromeric effect occurs only in the presence of an attacking reagent and disappears when it is removed."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Plus E effect occurs when pi-electrons are transferred to the atom to which the reagent gets attached."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Minus E effect occurs when pi-electrons are transferred away from the atom to which the reagent attaches."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resonance effect or mesomeric effect is the polarity produced in a molecule by interaction of pi-bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resonating structures must have the same number of paired and unpaired electrons and similar positions of nuclei."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resonance hybrid is more stable than any of the individual contributing resonance structures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resonance energy is the difference in energy between the actual hybrid and the most stable contributing structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hyperconjugation is the delocalization of sigma-electrons of C-H bonds of an alkyl group into adjacent pi-system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hyperconjugation is also called no-bond resonance and contributes to the stability of alkenes and carbocations."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Greater the number of alpha-hydrogen atoms in an alkene, the greater is its hyperconjugative stability."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electrophiles are electron-deficient reagents that accept an electron pair to form a new covalent bond."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Common electrophiles include carbocations, hydronium ions, nitronium ions, and neutral molecules like boron trifluoride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Nucleophiles are electron-rich reagents that donate an electron pair to form a new covalent bond."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Common nucleophiles include hydroxide ions, halide ions, ammonia, water, and carbanions containing lone electron pairs."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Organic reactions are classified into substitution, addition, elimination, rearrangement, and isomerization reaction types."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Purification of organic solids is commonly achieved by crystallization based on solubility differences in solvents."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sublimation is used to separate volatile organic solids from non-volatile impurities directly without melting."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Simple distillation is used to separate volatile liquids from non-volatile impurities with different boiling points."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fractional distillation is used when the boiling points of two liquids are very close to each other."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Distillation under reduced pressure is used for purifying liquids that decompose at their normal boiling points."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Steam distillation is used to extract and purify steam-volatile organic liquids that are insoluble in water."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Differential extraction separates organic compounds from aqueous solutions using a selective immiscible organic solvent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chromatography is an advanced technique used to separate components of a mixture based on differential migration."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Adsorption chromatography is based on the differential adsorption of components on a stationary phase surface."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Thin layer chromatography is a type of adsorption chromatography utilizing a thin layer of silica gel."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Partition chromatography is based on continuous differential partitioning of components between stationary and mobile phases."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Paper chromatography is a partition chromatography technique where paper pores hold the stationary water phase."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Retardation factor is the ratio of distance traveled by the substance to distance traveled by solvent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Qualitative analysis of carbon and hydrogen is done by heating organic compound with copper oxide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lassaigne's test is used to detect nitrogen, sulfur, and halogens in organic compounds via sodium fusion."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sodium fusion converts covalent bonds of nitrogen, sulfur, and halogens into water-soluble ionic sodium salts."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Nitrogen is detected as sodium cyanide, which reacts with iron sulfate to form Prussian blue precipitate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sulfur is detected as sodium sulfide, which gives a purple color with sodium nitroprusside solution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chlorine is detected by adding silver nitrate to fusion extract, yielding a white precipitate of silver chloride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bromine is detected by adding silver nitrate to fusion extract, yielding a pale yellow silver bromide precipitate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Iodine is detected by adding silver nitrate to fusion extract, yielding a yellow precipitate of silver iodide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Quantitative estimation of carbon and hydrogen is carried out using the Liebig combustion method."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In Liebig's method, carbon is oxidized to carbon dioxide and hydrogen is oxidized to water."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Quantitative estimation of nitrogen can be performed using either Dumas method or Kjeldahl method."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dumas method involves heating the organic compound with copper oxide to liberate free nitrogen gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Kjeldahl method involves digesting the organic compound with concentrated sulfuric acid to produce ammonium sulfate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Kjeldahl method cannot estimate nitrogen in nitro, azo compounds, or nitrogen present in the pyridine ring."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Quantitative estimation of halogens is performed using the Carius method with fuming nitric acid and silver nitrate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carius method converts halogens to silver halide precipitates, which are filtered, dried, and weighed."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sulfur is quantitatively estimated by precipitating it as barium sulfate after oxidation with fuming nitric acid."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Phosphorus is quantitatively estimated by converting it to ammonium phosphomolybdate or magnesium pyrophosphate precipitate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Quantitative estimation of oxygen is performed by converting oxygen to carbon monoxide using red-hot coke."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Isomerism is the phenomenon where compounds have the same molecular formula but different physical and chemical properties."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Structural isomers differ in the connectivity of atoms, whereas stereoisomers differ in spatial orientation of atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chain isomerism arises due to differences in the carbon skeletons or branching of the carbon chains."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Position isomerism arises when the functional group or substituent occupies different positions on same carbon skeleton."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Functional isomerism occurs when compounds have the same molecular formula but contain different functional groups."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Metamerism is caused by different alkyl groups attached to the same polyvalent functional group or heteroatom."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Tautomerism is a reversible interconversion of structural isomers in dynamic equilibrium, often involving hydrogen migration."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Keto-enol tautomerism is the most common form of tautomerism, involving migration of proton between carbon and oxygen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Stereoisomerism is divided into conformational isomerism and configurational isomerism, including geometrical and optical."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Conformational isomers are stereoisomers that can be interconverted by rotation around single covalent carbon-carbon bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Configurational isomers cannot be interconverted by simple bond rotation and require breaking and making bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Geometrical isomerism is exhibited by compounds with restricted rotation, such as alkenes and cyclic compounds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chirality is the property of non-superimposability of an object or molecule on its mirror image."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "An asymmetric carbon atom or chiral center is bonded to four different atoms or groups of atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Enantiomers are non-superimposable mirror image stereoisomers that rotate plane-polarized light in opposite directions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Diastereomers are stereoisomers that are not mirror images of each other and have different physical properties."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "A racemic mixture contains equal amounts of enantiomers and is optically inactive due to external compensation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Meso compounds contain chiral centers but are optically inactive due to an internal plane of symmetry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resolution is the process of separating a racemic mixture into its individual optically active enantiomers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "IUPAC nomenclature system provides systematic names based on word root, primary suffix, secondary suffix, and prefixes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Word root indicates the number of carbon atoms in the longest continuous carbon chain selected."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Primary suffix indicates the saturation or unsaturation of carbon chain as ane, ene, or yne."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Secondary suffix represents the principal functional group present in the organic compound molecule."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Prefixes are used to indicate the positions and names of substituents or side chains."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lowest locant rule requires numbering the carbon chain to give substituents the lowest possible numbers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In polyfunctional compounds, the principal functional group is selected based on a defined priority order."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carboxylic acids have the highest priority in IUPAC nomenclature, followed by acid derivatives and aldehydes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Organic molecules with conjugated double bonds are stabilized by delocalization of pi electrons over the system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bond line formulas represent carbon-carbon bonds as lines, with ends and intersections representing carbon atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Condensed formulas omit some or all covalent bonds, representing the structure in a single line."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Three-dimensional representation of organic molecules uses solid wedges for bonds pointing towards the observer."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dashed wedges are used in three-dimensional formulas to represent bonds pointing away from the observer."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fischer projections represent three-dimensional molecules on a flat sheet, with vertical and horizontal lines intersecting."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Newman projections view the carbon-carbon bond directly head-on, showing front and back carbon atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sawhorse projections represent the carbon-carbon bond from an oblique angle to show spatial relationships clearly."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Inductive effect is a distance-dependent phenomenon, which operates through sigma bonds in the carbon skeleton."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acidic strength of carboxylic acids increases with the presence of electron-withdrawing groups due to inductive effect."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Basic strength of aliphatic amines is influenced by inductive effect, steric hindrance, and solvation effects."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resonance structures must have similar energy content to contribute significantly to the resonance hybrid structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The stability of resonance structures increases with the number of covalent bonds and complete octets."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbocations are sp2 hybridized with a vacant p orbital perpendicular to the plane of three sigma bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbanions are sp3 hybridized with a pyramidal geometry, accommodating the lone pair in an sp3 orbital."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Free radicals are sp2 or near-planar sp3 hybridized with an unpaired electron in the p orbital."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Neutral nucleophiles contain lone pairs on electronegative atoms like nitrogen, oxygen, or sulfur for donation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Electrophilic reagents target nucleophilic centers, whereas nucleophilic reagents target electrophilic centers in organic reactions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Structural isomerism can be identified by comparing connectivity, whereas stereoisomerism requires three-dimensional spatial analysis."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydrocarbons are compounds composed entirely of carbon and hydrogen atoms, classified as aliphatic or aromatic."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkanes are saturated acyclic hydrocarbons containing only carbon-carbon single bonds with formula CnH2n+2."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon atoms in alkanes are sp3 hybridized with tetrahedral geometry and bond angles of 109.5 degrees."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Methane has a tetrahedral geometry, and is also known as marsh gas or fire damp."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ethane molecule has staggered and eclipsed conformations due to free rotation about carbon-carbon single bond."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Staggered conformation of ethane is more stable than eclipsed conformation because of minimum torsional strain."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In staggered conformation of ethane, hydrogen atoms on adjacent carbons are as far apart as possible."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In eclipsed conformation of ethane, hydrogen atoms on adjacent carbons are closest to each other, creating strain."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Torsional strain is the repulsive interaction between electron clouds of bonding orbital pairs in eclipsed conformation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The energy barrier for rotation about carbon-carbon single bond in ethane is about twelve kilojoules per mole."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Wurtz reaction is used to prepare symmetrical alkanes containing even numbers of carbon atoms from alkyl halides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In Wurtz reaction, alkyl halides react with sodium metal in dry ether to yield higher alkanes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Frankland reaction is similar to Wurtz reaction but uses zinc metal instead of sodium to form alkanes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Decarboxylation of sodium salts of carboxylic acids with soda lime yields alkanes containing one carbon less."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Soda lime is a mixture of sodium hydroxide and calcium oxide in the ratio of three to one."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Kolbe's electrolytic method involves electrolysis of sodium salts of fatty acids to yield alkanes at anode."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "During Kolbe's electrolysis, carbon dioxide gas and alkane are liberated at the anode, hydrogen gas at cathode."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sabatier-Senderens reaction involves the catalytic hydrogenation of alkenes or alkynes in presence of nickel catalyst."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Raney nickel is a finely divided nickel-aluminum alloy catalyst used for hydrogenation at lower temperatures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Corey-House synthesis is an excellent method for preparing unsymmetrical alkanes from alkyl halides using organocopper reagents."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkanes are relatively inert towards polar reagents because of non-polar carbon-carbon and carbon-hydrogen single bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Halogenation of alkanes takes place in the presence of sunlight or high temperatures via free radicals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The reactivity of halogens towards alkanes follows the order fluorine greater than chlorine, bromine, and iodine."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The replacement of hydrogen atoms of alkanes follows the order tertiary greater than secondary greater than primary."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Iodination of alkanes is reversible and is carried out in presence of oxidizing agents like iodic acid."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Nitration of alkanes is carried out in vapor phase at high temperatures to yield nitroalkanes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sulfonation of alkanes involves heating alkanes with fuming sulfuric acid to form alkyl sulfonic acids."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Complete combustion of alkanes yields carbon dioxide and water with the release of large amount of heat."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Incomplete combustion of alkanes in limited supply of air produces carbon monoxide and carbon black."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Catalytic oxidation of methane with copper tube at high temperature and pressure yields methanol."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Catalytic oxidation of methane with molybdenum oxide catalyst yields methanal as the major product."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxidation of methane in presence of manganese acetate catalyst yields ethanoic acid as product."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Isomerization of n-alkanes to branched chain alkanes occurs using anhydrous aluminum chloride and hydrochloric acid."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aromatization of n-hexane under heat and pressure with chromium or vanadium oxide catalyst yields benzene."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pyrolysis or cracking is the thermal decomposition of higher alkanes into lower alkanes, alkenes, and hydrogen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkenes are unsaturated hydrocarbons containing at least one double bond, with the general formula CnH2n."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon atoms forming double bonds in alkenes are sp2 hybridized, showing planar trigonal geometry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The double bond in alkenes consists of one strong sigma bond and one weak pi bond."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkenes show structural isomerism including chain and position isomerism, and geometrical stereoisomerism."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Geometrical isomers occur due to restricted rotation about carbon-carbon double bonds in alkenes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cis-alkenes have similar groups on the same side, while trans-alkenes have similar groups on opposite sides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cis-isomers are generally more polar and have higher boiling points than their trans-isomers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Trans-isomers are more symmetrical and have higher melting points than corresponding cis-isomers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkynes can be partially hydrogenated to cis-alkenes using Lindlar's catalyst, which is poisoned palladium."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkynes are reduced to trans-alkenes using sodium or lithium metal in liquid ammonia solvent."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dehydrohalogenation of alkyl halides with alcoholic potassium hydroxide yields alkenes via elimination reaction."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dehydrohalogenation reaction of alkyl halides is an example of beta-elimination or one-two elimination."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Saytzeff's rule states that elimination yields the more substituted, more stable alkene as the major product."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dehydration of alcohols with concentrated sulfuric acid at high temperatures yields alkenes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dehalogenation of vicinal dihalides with active zinc dust in warm ethanol yields the corresponding alkenes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkenes undergo electrophilic addition reactions due to the presence of easily polarizable pi electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of halogens to alkenes in carbon tetrachloride solvent yields corresponding vicinal dihalides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of bromine water to alkenes serves as a test for unsaturation, decolorizing the reddish-brown color."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of hydrogen halides to unsymmetrical alkenes follows Markovnikov's rule under normal conditions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Markovnikov's rule states that the hydrogen atom adds to carbon containing more hydrogen atoms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of hydrogen bromide to unsymmetrical alkenes in presence of organic peroxides yields anti-Markovnikov product."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Peroxide effect or Kharasch effect is observed only for hydrogen bromide and not for hydrogen chloride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydration of alkenes in presence of dilute sulfuric acid yields alcohols following Markovnikov's rule."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydroboration-oxidation of alkenes yields primary alcohols, representing an overall anti-Markovnikov addition of a water molecule."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ozonolysis of alkenes yields an ozonide intermediate, which decomposes with zinc and water to form carbonyls."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ozonolysis is used to determine the position of the double bond in an alkene molecule."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Baeyer's reagent is cold, dilute, alkaline potassium permanganate solution used to detect carbon-carbon unsaturation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Reaction of alkenes with Baeyer's reagent yields vicinal glycols and decolorizes the purple permanganate solution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acidic potassium permanganate oxidizes alkenes to ketones, carboxylic acids, or carbon dioxide depending on structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Polymerization is a process in which small molecules join to form a giant molecule called polymer."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Polymerization of ethene at high temperature and pressure in presence of catalyst yields polythene."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkynes are unsaturated hydrocarbons containing at least one triple bond, with formula CnH2n-2."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon atoms forming triple bonds in alkynes are sp hybridized, showing linear molecular geometry."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The carbon-carbon triple bond in alkynes consists of one sigma bond and two pi bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkynes exhibit chain, position, functional, and ring-chain isomerism but do not show geometrical isomerism."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkynes are prepared by the action of water on calcium carbide, yielding ethyne gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkynes can be prepared by dehydrohalogenation of vicinal dihalides using alcoholic potash and sodamide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Terminal alkynes are acidic because the sp hybridized carbon is highly electronegative, stabilizing conjugate base."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acidic hydrogen of terminal alkynes reacts with sodium metal to liberate flammable hydrogen gas."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Terminal alkynes react with ammoniacal silver nitrate solution to form white precipitates of silver acetylides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Terminal alkynes react with ammoniacal cuprous chloride solution to form red precipitates of copper acetylides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of hydrogen to alkynes in presence of platinum or palladium catalyst yields alkanes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of halogens to alkynes in carbon tetrachloride yields tetrahaloalkanes as the final product."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of hydrogen halides to alkynes follows Markovnikov's rule, yielding geminal dihalides."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydration of alkynes in presence of mercuric sulfate and sulfuric acid yields carbonyl compounds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Hydration of ethyne yields acetaldehyde, whereas higher alkynes yield ketones under identical conditions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Linear polymerization of ethyne under controlled conditions yields polyacetylene, which conducts electricity when doped."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cyclic polymerization of ethyne by passing through red-hot iron tube at high temperature yields benzene."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Cyclic polymerization of propyne by passing through red-hot iron tube yields mesitylene or one-three-five-trimethylbenzene."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aromatic hydrocarbons are cyclic, planar conjugated compounds that exhibit exceptional stability due to resonance."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aromatic compounds are also called arenes, and are classified as benzenoid or non-benzenoid."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Huckel's rule states that aromatic compounds must contain four n plus two pi electrons in planar ring."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Benzene is a planar hexagon with all carbon-carbon bond lengths equal to one hundred thirty-nine picometers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "All carbon atoms in benzene ring are sp2 hybridized, containing unhybridized p orbitals perpendicular to plane."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Decarboxylation of sodium benzoate by heating with soda lime yields benzene as the product."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Reduction of phenol by heating with zinc dust yields benzene and zinc oxide byproduct."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Benzene undergoes electrophilic aromatic substitution reactions rather than addition reactions to preserve resonance stability."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Nitration of benzene is carried out using a mixture of concentrated nitric and sulfuric acids."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The active electrophile in the nitration of benzene is the nitronium ion, NO2 plus."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sulfonation of benzene is carried out using fuming sulfuric acid or oleum at room temperature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The active electrophile in the sulfonation of benzene is sulfur trioxide, which is neutral but electrophilic."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Halogenation of benzene requires a halogen and a Lewis acid catalyst like anhydrous ferric chloride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The Lewis acid catalyst in halogenation generates the halonium electrophile by polarising the halogen bond."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Friedel-Crafts alkylation of benzene involves reaction with an alkyl halide in presence of anhydrous aluminum chloride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The electrophile in Friedel-Crafts alkylation is a carbocation, which can undergo rearrangement before attacking."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Friedel-Crafts acylation of benzene involves reaction with an acyl halide and anhydrous aluminum chloride."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The electrophile in Friedel-Crafts acylation is the acylium ion, which is resonance stabilized and does not rearrange."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Mechanism of electrophilic substitution involves generation of electrophile, formation of carbocation intermediate, and proton removal."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The carbocation intermediate formed in electrophilic aromatic substitution is stabilized by resonance and called sigma complex."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Activating groups increase electron density on the benzene ring, making it more reactive towards electrophiles."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Deactivating groups decrease electron density on the benzene ring, making it less reactive towards electrophiles."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ortho-para directors direct incoming electrophiles to the ortho and para positions of mono-substituted benzene."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Most activating groups like hydroxyl, amino, and alkoxy groups are ortho-para directors due to resonance."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Meta directors direct incoming electrophiles to the meta position of mono-substituted benzene rings."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Deactivating groups like nitro, cyano, and carboxylic acid groups are meta directors due to resonance."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Halogens are deactivating due to inductive effect, but ortho-para directing due to resonance effects."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of hydrogen to benzene at high temperature under pressure in presence of nickel yields cyclohexane."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of chlorine to benzene in presence of ultraviolet light yields benzene hexachloride, an insecticide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Benzene hexachloride is also known as gammaxene, lindane, or six-six-six, and is highly toxic."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Combustion of benzene in excess air produces carbon dioxide, water, and a very sooty flame."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Common examples of polynuclear aromatic hydrocarbons include naphthalene, anthracene, phenanthrene, and carcinogenic benzopyrene molecules."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carcinogenicity is the property of substances to cause cancer in living tissues by damaging cellular DNA."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carcinogenic hydrocarbons are formed by incomplete combustion of organic matter like tobacco, coal, and petroleum."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carcinogenic hydrocarbons undergo metabolic activation in the human body to form reactive epoxides that cause cancer."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkanes show chain isomerism starting from butane, which has two structural isomers: n-butane and isobutane."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Physical properties of alkanes like boiling points increase regularly with increase in molecular mass."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Branching in alkanes decreases the boiling point because it decreases surface area and van der Waals forces."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkanes are virtually insoluble in water but highly soluble in non-polar organic solvents like ether."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Liquid alkanes are less dense than water and float on its surface due to lower density."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Conformers of ethane cannot be separated at room temperature because energy barrier is very low."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkenes show geometrical isomerism only when each double-bonded carbon is attached to two different groups."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of halogens to alkenes is stereospecific, typically yielding trans-addition products in organic solvents."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of hydrogen halides to alkenes proceeds through a carbocation intermediate, which may undergo rearrangement."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ozonolysis of propene yields formaldehyde and acetaldehyde upon reductive workup with zinc and water."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ozonolysis of 2-butene yields two molecules of acetaldehyde upon reductive workup with zinc and water."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acidic potassium permanganate cleavage of 2-butene yields two molecules of acetic acid as final products."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Reaction of ethyne with sodium metal yields monosodium acetylide first, then disodium acetylide at higher temperatures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Alkynes undergo nucleophilic addition reactions with HCN in presence of Ba(CN)2 to form acrylonitrile."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Addition of ozone to ethyne yields glyoxal after zinc-water reduction of the ethyne diozonide intermediate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resonating structures of benzene are called Kekulé structures, showing alternating single and double bonds."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Resonance hybrid representation of benzene shows a circle inside the hexagon, indicating delocalized pi electrons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Stability of benzene is indicated by its low heat of hydrogenation compared to hypothetical cyclohexatriene."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Friedel-Crafts alkylation cannot be carried out on strongly deactivated benzene rings like nitrobenzene."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Aniline does not undergo Friedel-Crafts reaction because it forms a salt with Lewis acid catalyst."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Environmental chemistry is the scientific study of chemical phenomena occurring in the environment and human impact."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Environmental pollution is the addition of harmful substances to the environment, causing adverse changes in biosphere."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pollutants can be solid, liquid, or gaseous substances present in greater concentration than natural abundance."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Biodegradable pollutants are decomposed by microorganisms, whereas non-biodegradable pollutants persist in the environment."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Tropospheric pollution is caused by gaseous pollutants like oxides of sulfur, nitrogen, carbon, and particulate matter."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxides of sulfur, mainly sulfur dioxide, cause respiratory diseases in humans and damage plant foliage."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Sulfur dioxide is oxidized to sulfur trioxide in the atmosphere, catalyzed by particulate matter or ozone."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxides of nitrogen are formed when lightning strikes or when fossil fuels are burned at high temperatures."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Nitrogen dioxide is harmful to plants, causing leaf fall, and retards the rate of photosynthesis."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon monoxide is a highly poisonous gas formed by the incomplete combustion of fossil fuels."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon monoxide reduces the oxygen-carrying capacity of blood by forming a stable complex called carboxyhemoglobin."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Carbon dioxide is released by respiration, combustion of fossil fuels, and decomposition of limestone in industries."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Increased concentration of carbon dioxide in the atmosphere is the primary cause of global greenhouse effect."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Greenhouse gases include carbon dioxide, methane, water vapor, nitrous oxide, chlorofluorocarbons, and ozone in troposphere."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Greenhouse effect is the warming of Earth's surface due to trapping of infrared radiation by atmosphere."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Global warming leads to melting of polar ice caps, rising sea levels, and climate change."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acid rain is defined as rain water with a pH value of less than five point six."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acid rain is formed when atmospheric sulfur dioxide and nitrogen dioxide react with water and oxygen."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acid rain damages buildings and monuments made of marble and limestone, converting them to calcium sulfate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "The fading of Taj Mahal is caused by acid rain reacting with its marble structure."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Acid rain washes away essential nutrients from the soil, leading to forest decline and agricultural damage."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Particulate pollutants are minute solid particles or liquid droplets suspended in air, classified as viable or non-viable."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Viable particulates include living organisms like bacteria, fungi, molds, and algae dispersed in the atmosphere."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Non-viable particulates are classified into smoke, dust, mists, and fumes based on their physical nature."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Smoke particulates consist of solid or mixture particles formed during combustion of organic substances like coal."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dust particulates consist of fine solid particles produced during crushing, grinding, and sandblasting processes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Mists are produced by particles of spray liquids and condensation of vapors in the air."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fumes are generally obtained by the condensation of sublimed materials during metallurgical and chemical operations."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Smog is a combination of smoke and fog, representing a major type of air pollution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Classical smog occurs in cool, humid climates and is a mixture of smoke, fog, and sulfur dioxide."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Classical smog is chemically reducing in nature, and is also known as London smog."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Photochemical smog occurs in warm, dry, and sunny climates, resulting from action of sunlight on hydrocarbons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Photochemical smog is oxidizing in nature, and contains high concentrations of ozone and peroxyacetyl nitrate."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Nitrogen dioxide splits into nitric oxide and oxygen atom under the influence of solar radiation."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Oxygen atoms react with molecular oxygen to form ozone, a powerful oxidizing agent in photochemical smog."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ozone reacts with unburnt hydrocarbons to produce aldehydes, ketones, and peroxyacetyl nitrate in photochemical smog."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Peroxyacetyl nitrate and ozone are powerful eye irritants and cause breathing difficulties in humans."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Photochemical smog can be controlled by using catalytic converters in automobiles to reduce hydrocarbon emissions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Certain plants like Pinus, Juniperus, and Quercus can metabolize oxides of nitrogen, helping control smog."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Stratospheric pollution involves the depletion of ozone layer by ozone-depleting substances like chlorofluorocarbons."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chlorofluorocarbons are synthetic, inert, non-toxic, and non-flammable compounds used in refrigeration and air conditioning."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "In the stratosphere, chlorofluorocarbons decompose under ultraviolet radiation to release highly reactive chlorine free radicals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chlorine free radicals react with ozone to form chlorine monoxide and molecular oxygen, destroying ozone."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "One chlorine radical can destroy thousands of ozone molecules before being removed from the stratosphere."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Depletion of ozone layer allows harmful ultraviolet-B radiation to reach the Earth's surface."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ultraviolet-B radiation causes skin cancer, cataracts, sunburn, and damages phytoplanktons and fish productivity."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Ozone hole is a localized depletion of ozone layer over Antarctica during spring season."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Polar stratospheric clouds provide surfaces for chlorine activation, accelerating ozone depletion over Antarctica in spring."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Water pollution is the contamination of water bodies, making water unfit for consumption and ecosystem support."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pathogens are disease-causing microorganisms like bacteria and viruses that enter water bodies from domestic sewage."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Organic wastes include leaves, grass, trash, and animal excreta that pollute water and increase bacterial activity."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Biochemical Oxygen Demand measures the amount of oxygen required by bacteria to break down organic waste."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "High Biochemical Oxygen Demand indicates high level of water pollution and low dissolved oxygen levels."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Eutrophication is the nutrient enrichment of water bodies, leading to algal blooms and ecological imbalance."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Algal blooms deplete dissolved oxygen in water, causing death of fish and other aquatic organisms."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chemical pollutants in water include heavy metals, detergents, fertilizers, pesticides, and polychlorinated biphenyls."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fluoride concentration in drinking water up to one ppm prevents tooth decay by forming fluorapatite."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Excess fluoride above two ppm causes mottling of teeth and skeletal fluorosis in humans."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Lead contamination in drinking water above fifty ppb causes damage to kidney, liver, and nervous system."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Nitrate concentration in drinking water above fifty ppm causes methemoglobinemia or blue baby syndrome."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Excess sulfate in drinking water above five hundred ppm causes a laxative effect in humans."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Soil pollution is caused by agricultural chemicals like pesticides, herbicides, fungicides, and synthetic fertilizers."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Chlorinated organic toxins like DDT are persistent and accumulate in food chain through biomagnification."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Organophosphates and carbamates are biodegradable pesticides but are highly toxic to human nerve systems."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Herbicides like sodium chlorate and sodium arsenite are used to kill weeds but pollute soil."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Industrial wastes are categorized into biodegradable and non-biodegradable wastes containing toxic heavy metals."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Fly ash is a major industrial waste from thermal power plants used in cement making."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Gypsum and slag are industrial wastes from chemical and metallurgical plants used in building materials."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Green chemistry is an approach to design chemical products that reduce or eliminate hazardous substances."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Green chemistry utilizes eco-friendly solvents, renewable raw materials, and maximizes atom economy in reactions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Dry cleaning of clothes now uses liquefied carbon dioxide with suitable detergent instead of tetrachloroethene."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Bleaching of paper is now done using hydrogen peroxide instead of chlorine gas, reducing pollution."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Synthesis of acetaldehyde is now carried out in one step by catalytic oxidation of ethene."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Waste management involves collection, treatment, recycling, and safe disposal of domestic and industrial wastes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Solar energy and biomass are clean, renewable energy sources that help reduce greenhouse gas emissions."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Environmental education creates awareness among people about conservation of natural resources and pollution control."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Biodegradable plastics are being developed from plant starch to replace persistent synthetic polymer wastes."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Pesticides should be replaced by biopesticides and integrated pest management to preserve soil health."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Industrial effluents must be treated to remove toxic chemicals before discharging into natural water bodies."
  } as ScienceFact,
  {
    category: "Chemistry",
    text: "Green chemistry principles help achieve sustainable development by balancing economic growth and environmental protection."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A set is a well-defined collection of distinct objects, where well-defined means we can definitely determine if any object belongs to it."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The empty set, also known as the null or void set, contains no elements and is represented by the symbol phi."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A set with a finite number of elements is called a finite set, while a set with unlimited elements is an infinite set."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A set A is a subset of set B if every element of set A is also an element of set B."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Every set is a subset of itself, and the empty set is a subset of every set in any universe."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The power set of a set A is the collection of all subsets of A and is denoted by P of A."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a finite set A contains n elements, then its power set contains exactly two raised to the power n elements."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The total number of non-empty subsets of a finite set with n elements is equal to two raised to the power n minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A universal set is a set that contains all objects under consideration, usually denoted by the capital letter U."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The union of sets A and B is the set of all elements which are in A or in B or in both."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intersection of sets A and B is the set of all elements which are common to both A and B."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two sets A and B are called disjoint sets if their intersection is the empty set, meaning they share no common elements."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The difference of two sets A and B, written as A minus B, is the set of elements belonging to A but not B."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The complement of a set A is the set of all elements of the universal set U which are not in set A."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "De Morgan's first law states that the complement of the union of two sets is equal to the intersection of their complements."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "De Morgan's second law states that the complement of the intersection of two sets is equal to the union of their complements."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For any two finite sets A and B, the cardinality of their union is n of A plus n of B minus their intersection."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For any three finite sets A, B, and C, their union cardinality equals sum of individual cardinalities minus double intersections plus triple intersection."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A set is represented in either roster or tabular form, or in set-builder form using a characterizing property of its elements."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intersection of set A with its complement is always the empty set, which shows they are mutually exclusive."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The union of set A with its complement is always equal to the universal set, illustrating that they are collectively exhaustive."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The symmetric difference of sets A and B contains elements which belong to A or B but not to both sets."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cardinality of the power set of an empty set is exactly one, since the empty set has only itself as a subset."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If set A has m elements and B has n elements, the number of relations from A to B is two raised to mn."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An interval that contains both of its endpoints is called a closed interval and is represented by using square brackets."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An open interval excludes both endpoints and is denoted by parentheses, representing all real numbers strictly between those endpoints."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Semi-open or semi-closed intervals contain one endpoint and exclude the other, combining square brackets and parentheses."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The set of all real numbers is an infinite set and cannot be written in roster form due to its uncountable nature."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of proper subsets of a set with n elements is two raised to the power n minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The union operation on sets is commutative, meaning set A union set B is always equal to set B union set A."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intersection operation on sets is commutative, meaning set A intersection set B is always equal to set B intersection set A."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The union operation on sets is associative, meaning grouping does not affect the final union of three or more sets."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intersection operation on sets is associative, meaning grouping does not affect the final intersection of three or more sets."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intersection of sets distributes over the union of sets, which is a fundamental algebraic property of set operations."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The union of sets distributes over the intersection of sets, which is a fundamental algebraic property of set operations."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The complement of the complement of any set A is the set A itself, illustrating the law of double complementation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The difference operation on sets is not commutative, meaning set A minus B is generally not equal to B minus A."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two sets are equal if they have exactly the same elements, regardless of the order in which elements are listed."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The Cartesian product of two non-empty sets A and B is the set of all ordered pairs where the first element belongs to A."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If set A has p elements and set B has q elements, then their Cartesian product contains exactly p times q elements."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A relation R from a non-empty set A to a non-empty set B is a subset of the Cartesian product of A and B."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The domain of a relation R is the set of all first elements of the ordered pairs belonging to the relation R."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The range of a relation R is the set of all second elements of the ordered pairs belonging to the relation R."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The whole set B is called the co-domain of the relation R, and the range is always a subset of the co-domain."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A relation is represented algebraically either by the roster method or by the set-builder method, or visually by an arrow diagram."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A function f from set A to set B is a relation where every element of A has unique image in B."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The domain of a function f from A to B is the entire set A, since every element must have an image."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a function is defined from set A to set B, then set B is called the co-domain of the function."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The range of a function is the set of all actual outputs or images of the domain elements under that function."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A real-valued function is a function whose range is either the set of real numbers or a subset of real numbers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A real function is a function whose domain and range are both subsets of the set of real numbers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The identity function associates each real number with itself, mapping every element of the domain to the exact same element."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The graph of the identity function is a straight line passing through the origin and making an angle of forty-five degrees."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The constant function maps every real number in the domain to a fixed real number c, producing a horizontal line graph."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A polynomial function is defined by a formula containing non-negative integer powers of the variable with real coefficients."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A rational function is defined as the quotient of two polynomial functions, where the denominator polynomial is not equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The domain of a rational function excludes all real values of the variable that make the denominator polynomial equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The modulus function, or absolute value function, associates every non-negative real number with itself and every negative number with its negation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The range of the modulus function is the set of all non-negative real numbers, which includes zero and all positive numbers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The signum function yields one for positive inputs, minus one for negative inputs, and zero when the input is exactly zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The range of the signum function consists of exactly three real numbers, which are minus one, zero, and positive one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The greatest integer function associates each real number with the greatest integer that is less than or equal to that number."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The greatest integer function is also called the step function due to the step-like appearance of its graph."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The domain of the greatest integer function is the set of all real numbers, while its range is the set of integers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of two real functions f and g is defined by adding their outputs for each point in their common domain."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of two real functions f and g is defined by multiplying their outputs for each point in their common domain."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The quotient of two real functions f and g is defined by dividing f of x by g of x for all non-zero denominator points."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The domain of the sum or difference of two functions is the intersection of their individual domains."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The domain of the product of two real functions is the intersection of the domains of the two individual functions."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The domain of the quotient function f over g is the intersection of their domains excluding points where g of x equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A function is called an even function if f of minus x is equal to f of x for all x in its domain."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A function is called an odd function if f of minus x is equal to minus f of x for all x in domain."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The graph of an even function is symmetric about the y-axis, meaning it looks identical when reflected across the vertical axis."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The graph of an odd function is symmetric about the origin, meaning a half-turn rotation leaves the graph unchanged."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A relation is called a function if and only if no two distinct ordered pairs have the same first element."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The vertical line test states that a graph represents a function if no vertical line intersects the graph more than once."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An angle is a measure of rotation of a given ray about its initial point to obtain the terminal ray."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the rotation of a ray is counter-clockwise, the angle is positive; if the rotation is clockwise, the angle is negative."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "One radian is the measure of an angle subtended at the center of a circle by an arc of length equal to radius."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The relation between degrees and radians is that pi radians is exactly equal to one hundred and eighty degrees."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The length of an arc of a circle of radius r subtending an angle theta in radians at the center is r times theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sine function is positive in the first and second quadrants, but negative in the third and fourth quadrants."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cosine function is positive in the first and fourth quadrants, but negative in the second and third quadrants."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent function is positive in the first and third quadrants, but negative in the second and fourth quadrants."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The domain of both the sine and cosine functions is the set of all real numbers, representing any angle of rotation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The range of both the sine and cosine functions is the closed interval from minus one to positive one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent function is undefined for odd multiples of pi divided by two, where the cosine function is equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cosecant function is undefined for integral multiples of pi, where the sine function is equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The fundamental trigonometric identity states that the sum of the squares of sine and cosine of any angle is one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The trigonometric identity states that one plus the square of the tangent of an angle equals the square of secant."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The trigonometric identity states that one plus the square of the cotangent of an angle equals the square of cosecant."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sine function is an odd function, meaning sine of minus x is equal to minus sine of x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cosine function is an even function, meaning cosine of minus x is equal to cosine of x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent function is an odd function, meaning tangent of minus x is equal to minus tangent of x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The values of sine and cosine repeat after an interval of two pi, which means their period is two pi."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The values of tangent and cotangent repeat after an interval of pi, which means their fundamental period is pi."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sine of the sum of two angles A and B is sine A cosine B plus cosine A sine B."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cosine of the sum of two angles A and B is cosine A cosine B minus sine A sine B."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent of the sum of two angles A and B is tangent A plus tangent B divided by one minus their product."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sine of twice an angle theta is equal to two sine theta cosine theta, a crucial double angle formula."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cosine of twice an angle theta can be expressed as cosine squared theta minus sine squared theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cosine of twice an angle theta is also equal to one minus two times the square of sine theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cosine of twice an angle theta is also equal to two times the square of cosine theta minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent of twice an angle is two tangent theta divided by the quantity one minus tangent squared theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sine of three times theta is three sine theta minus four times the cube of sine theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cosine of three times theta is four times the cube of cosine theta minus three cosine theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of sine A and sine B is two sine of their average times cosine of their half difference."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The difference of sine A and sine B is two cosine of their average times sine of their half difference."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of cosine A and cosine B is two cosine of their average times cosine of their half difference."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The difference of cosine A and cosine B is minus two sine of their average times sine of their half difference."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of two sine theta and cosine phi is equal to sine of their sum plus sine of their difference."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general solution of sine theta equals zero is theta equals n times pi, where n is any integer."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general solution of cosine theta equals zero is theta equals odd multiples of pi divided by two."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general solution of tangent theta equals zero is theta equals n times pi, where n is any integer."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Mathematical induction is a mathematical proof technique used to prove that a statement holds for all natural numbers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The base step of mathematical induction involves verifying that the given statement is true for the first natural number, usually one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The inductive step assumes the statement is true for a natural number k, then proves it holds for k plus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The assumption that the mathematical statement is true for n equals k is known as the inductive hypothesis."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If both the base step and the inductive step are proven, the statement is true for all natural numbers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Mathematical induction is based on the well-ordering principle of natural numbers, which states every non-empty subset has a least element."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The principle of mathematical induction ensures the validity of formulas for sums of series, divisibility properties, and inequalities."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Strong induction is a variation where the inductive step assumes the statement holds for all values up to k."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the first n natural numbers is given by the formula n times n plus one divided by two."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of squares of the first n natural numbers is n times n plus one times two n plus one, divided by six."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of cubes of the first n natural numbers is the square of the sum of the first n natural numbers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Divisibility statements, such as ten raised to n minus one is divisible by nine, are commonly proved using mathematical induction."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The inequality that one plus x raised to the power n is greater than or equal to one plus n times x is Bernoulli's inequality."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In mathematical induction, proving the base case is essential, as the inductive step alone does not guarantee truth."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Induction can start at any integer base value, not just one, to prove statements for all integers greater than or equal to that base."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Statement P of n holds for all natural numbers if P of one is true and P of k implies P of k plus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the first n odd natural numbers is always equal to the square of n, which can be proved by induction."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the first n even natural numbers is given by the formula n times the quantity n plus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of any three consecutive natural numbers is always divisible by six, which is easily verified by mathematical induction."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For real number x greater than minus one, the inequality one plus x raised to n is greater than or equal to one plus nx."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Induction is a deductive reasoning process, despite its name, because it establishes a general rule with absolute logical certainty."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of subsets of a set with n elements being two raised to n can be proved using mathematical induction."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "De Moivre's theorem for integer exponents is frequently proved for all natural numbers using the principle of mathematical induction."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The Fibonacci sequence terms can be expressed or verified using mathematical induction for relations involving the golden ratio."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Inductive proofs are structured to bridge the gap between finite verification and infinite truth using a step-by-step logical ladder."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A false statement can appear to satisfy the inductive step, which highlights the absolute necessity of the base case verification."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Multi-variable induction can be used to prove statements involving more than one natural number variable by inducting on one at a time."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the angles of a convex polygon with n sides is n minus two times one hundred eighty degrees."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Induction can be applied to prove inequalities, showing that one expression grows faster than another for sufficiently large n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Double mathematical induction is a technique used when a mathematical statement depends on two independent natural number parameters."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A complex number is an ordered pair of real numbers, usually written in the form a plus i times b."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The symbol i represents the imaginary unit, which satisfies the fundamental relation that its square is equal to minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For a complex number z equals a plus i times b, a is the real part and b is the imaginary part."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two complex numbers are equal if and only if their real parts are equal and their imaginary parts are equal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The conjugate of a complex number z equals a plus i times b is defined as a minus i times b."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of a complex number and its conjugate is always a non-negative real number equal to the square of its modulus."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The modulus of a complex number z equals a plus i times b is the square root of a squared plus b squared."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The modulus of a product of two complex numbers is equal to the product of their individual moduli."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The modulus of the quotient of two complex numbers is the quotient of their moduli, provided the denominator is non-zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The conjugate of the sum of two complex numbers is equal to the sum of their individual conjugates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The conjugate of the product of two complex numbers is equal to the product of their individual conjugates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The polar representation of a complex number z is r times the quantity cosine theta plus i times sine theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In the polar representation of a complex number, r is the modulus and theta is called the argument or amplitude."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The principal argument of a complex number lies in the interval greater than minus pi and less than or equal to pi."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The Argand plane is a geometric representation of complex numbers as points in a two-dimensional Cartesian coordinate system."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The x-axis of the Argand plane is called the real axis, and the y-axis is called the imaginary axis."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The conjugate of a complex number is the reflection of that complex number across the real axis in the Argand plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance between two complex numbers in the Argand plane is equal to the modulus of their difference."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The triangle inequality states that the modulus of the sum of two complex numbers is at most the sum of their moduli."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The modulus of the difference of two complex numbers is greater than or equal to the difference of their moduli."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The square root of a negative real number minus x is defined as i times the square root of positive x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A quadratic equation with real coefficients has complex roots if its discriminant is strictly less than zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The complex roots of a quadratic equation with real coefficients always occur in conjugate pairs."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The cube roots of unity are one, omega, and omega squared, where omega is a specific complex number."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the three cube roots of unity is equal to zero, which is a fundamental algebraic identity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of the three cube roots of unity is equal to one, meaning the cube of omega is one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The n-th roots of unity are represented geometrically as the vertices of a regular n-sided polygon inscribed in the unit circle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of all the n-th roots of unity is always equal to zero for any integer n greater than one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of all the n-th roots of unity is equal to minus one raised to the power n minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The polar angle theta of a complex number in the first quadrant is the arctangent of y divided by x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The polar angle theta of a complex number in the second quadrant is pi minus the arctangent of y over x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The polar angle theta of a complex number in the third quadrant is the arctangent of y over x minus pi."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The polar angle theta of a complex number in the fourth quadrant is the negative arctangent of y over x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The imaginary unit i raised to any multiple of four yields positive one, demonstrating its cyclic behavior of period four."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of any four consecutive powers of the imaginary unit i is always equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the real part of a complex number is zero, it is called a purely imaginary number."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the imaginary part of a complex number is zero, it is called a purely real number."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Multiplication of a complex number by i corresponds to a ninety degree counter-clockwise rotation about the origin in Argand plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two real numbers or algebraic expressions related by the symbols less than, greater than, or equal are called inequalities."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Strict inequalities use only the less than or greater than symbols, excluding equality between the expressions."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Slack inequalities allow for the possibility of equality, using the symbols less than or equal, or greater than or equal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A linear inequality in one variable can be written in the form ax plus b is less than zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Equal numbers may be added to or subtracted from both sides of an inequality without affecting the inequality sign."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Both sides of an inequality can be multiplied or divided by the same positive number without changing the inequality sign."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "When both sides of an inequality are multiplied or divided by a negative number, the inequality sign is reversed."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The solution set of an inequality is the set of all real values of the variable that make the statement true."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The graph of a linear inequality in one variable is represented on the real number line."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A solid circle on the number line represents that the endpoint is included in the solution of the inequality."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An open circle on the number line represents that the endpoint is excluded from the solution of the inequality."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A linear inequality in two variables is represented graphically as a half-plane in the two-dimensional Cartesian plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The line representing the boundary of a strict inequality in two variables is drawn as a dashed line."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The line representing the boundary of a slack inequality in two variables is drawn as a solid line."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "To determine which half-plane satisfies a linear inequality, we test a point not lying on the boundary line."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The origin, zero comma zero, is commonly used as a test point to determine the solution region of an inequality."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The solution region of a system of linear inequalities is the intersection of the solution regions of individual inequalities."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A system of linear inequalities is said to be consistent if its solution region is non-empty."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the solution region of a system of linear inequalities does not exist, the system is inconsistent."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The graphical method is highly effective for solving systems of linear inequalities in two variables."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The solution set of the inequality modulus of x is less than a is the open interval from minus a to a."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The solution set of the inequality modulus of x is greater than a is the union of two open intervals."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For any real numbers a and b, if a is less than b, then minus a is greater than minus b."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The reciprocal of a positive number is positive, and the reciprocal of a negative number is negative."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a and b are positive numbers and a is less than b, then one over a is greater than one over b."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A closed half-plane includes the boundary line, while an open half-plane does not include the boundary line."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The inequality sign does not change when we take the square of both sides of an inequality with non-negative terms."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Linear inequalities are fundamental in linear programming, where they represent constraints on a set of decision variables."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An inequality of the form ax plus by is greater than c is a linear inequality in two variables."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Solving an inequality means finding all real values of the variable for which the inequality holds true."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If one event occurs in m ways and another in n ways, both occur sequentially in m times n ways."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The factorial of a positive integer n, denoted by n factorial, is the product of all positive integers less than or equal to n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "By definition, the value of zero factorial is equal to one, which is essential for consistency in combinatorial formulas."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A permutation is an arrangement in a definite order of a number of objects taken some or all at a time."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of permutations of n distinct objects taken r at a time is given by n factorial divided by n minus r factorial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of permutations of n distinct objects taken all at a time is equal to n factorial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Permutations of n objects with p of one kind and q of another is n factorial divided by p factorial times q factorial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A combination is a selection of a number of objects where the order of selection does not matter."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of combinations of n distinct objects taken r at a time is denoted by n C r."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The formula for n C r is n factorial divided by the product of r factorial and n minus r factorial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The relationship between permutations and combinations is that n P r is equal to r factorial times n C r."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The value of n C r is equal to n C n minus r, representing the symmetry of choosing and rejecting objects."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of n C r and n C r minus one is equal to n plus one C r, which is Pascal's rule."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The total number of ways to select any number of items from n distinct items is two raised to the power n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The total number of ways to select at least one item from n distinct items is two raised to the power n minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of combinations of n distinct objects taken r at a time is zero if r is greater than n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If n C x is equal to n C y, then either x equals y or x plus y is equal to n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of circular permutations of n distinct objects placed around a circle is equal to n minus one factorial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the clockwise and counter-clockwise arrangements of a circular permutation are considered identical, the number is half of n minus one factorial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of permutations of n different objects taken r at a time when repetition of objects is allowed is n raised to r."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Ways to divide m plus n distinct objects into groups of sizes m and n is m plus n factorial over m factorial n factorial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of ways to distribute n identical objects into r distinct groups is given by n plus r minus one C r minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of diagonals in a polygon of n sides is given by the formula n times n minus three divided by two."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of triangles that can be formed using n points, where no three points are collinear, is n C three."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If m points out of n points are collinear, the number of triangles formed is n C three minus m C three."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Lines formed by joining n points where m points are collinear equals n C two minus m C two plus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of ways of selecting r objects out of n identical objects is exactly one, as all objects are indistinguishable."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of ways to arrange n distinct objects in a row is n factorial, which grows very rapidly as n increases."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of ways of selecting at least one object from p identical objects of one kind is p."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Selecting at least one object from p identical items and q identical items yields p plus one times q plus one minus one ways."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of ways in which n distinct things can be distributed equally among n persons is n factorial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Combinations are used when order is irrelevant, while permutations are used when order is the defining characteristic of the arrangement."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In permutations, changing the position of even a single element creates a completely new and distinct arrangement."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In combinations, changing the position of elements within a selected group does not create a new selection."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Ways to select r items from n distinct items when a particular item is always included is n minus one C r minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of ways to select r items from n distinct items where a particular item is always excluded is n minus one C r."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The value of n C zero is equal to one, representing the single way to select nothing from n items."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The value of n C n is equal to one, representing the single way to select all n items from n items."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The Binomial Theorem provides a formula for expanding any power of a binomial expression of the form x plus y."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The binomial expansion of x plus y raised to the power n has exactly n plus one terms in it."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general term in the expansion of x plus y raised to the power n is given by T r plus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general term T r plus one is equal to n C r times x raised to n minus r times y raised to r."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In any binomial expansion, the sum of the indices of the two terms in each term is always equal to n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The binomial coefficients of terms equidistant from the beginning and the end of the expansion are equal due to symmetry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The binomial coefficients n C zero, n C one, up to n C n are also known as binomial coefficients."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of all binomial coefficients in the expansion of one plus x raised to the power n is two raised to n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the binomial coefficients of odd terms is equal to the sum of the binomial coefficients of even terms."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the coefficients of odd terms in a binomial expansion is equal to two raised to the power n minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the coefficients of even terms in a binomial expansion is equal to two raised to the power n minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If n is even, the middle term in the expansion of x plus y raised to n is the term n over two plus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If n is an odd integer, then there are exactly two middle terms in the expansion of x plus y raised to n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The two middle terms when n is odd are the terms n plus one divided by two and n plus three divided by two."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coefficient of x raised to the power r in the expansion of one plus x raised to n is n C r."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Pascal's Triangle is a triangular arrangement of numbers where each number is the sum of the two directly above it."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The rows of Pascal's Triangle correspond directly to the coefficients of binomial expansions of successive positive integer powers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The binomial expansion of x minus y raised to n has alternating signs, starting with positive and ending with negative or positive."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The term independent of x in a binomial expansion is the term in which the exponent of x is equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The ratio of two consecutive terms in a binomial expansion can be expressed simply using the index n and term positions."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coefficient of the greatest term in the expansion of one plus x raised to n depends on the value of x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the squares of the binomial coefficients is equal to two n C n, which is a key identity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The binomial theorem can be extended to negative and fractional exponents for values of x whose modulus is less than one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The expansion of a binomial with a negative integer exponent contains an infinite number of terms in its series."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For the expansion of one minus x raised to minus one, all coefficients in the infinite series are equal to positive one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general term of one minus x raised to minus n equals n plus r minus one C r times x raised to r."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Terms in the expansion of a multinomial with k terms raised to n is n plus k minus one C k minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of coefficients in any polynomial expansion is found by substituting all variable values in the expression with one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The term containing the highest power of x in the expansion of a binomial is always the first term of the expansion."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The term containing the lowest power of x in the expansion of a binomial is always the last term of the expansion."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The binomial coefficient n C r can be written as n times n minus one down to n minus r plus one over r factorial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coefficient of any term in the binomial expansion is always a positive integer, as it represents combinations of selections."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Expansion of one plus x raised to n is one plus nx plus n times n minus one divided by two times x squared."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In the expansion of x plus y raised to n, the power of x decreases by one in each successive term."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In the expansion of x plus y raised to n, the power of y increases by one in each successive term."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The first term in the binomial expansion of x plus y raised to n is x raised to the power n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The last term in the binomial expansion of x plus y raised to n is y raised to the power n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of coefficients of the expansion of x minus y raised to n is zero, obtained by setting x and y to one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A sequence is an ordered list of numbers that follow a specific pattern or rule for generating successive terms."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A series is the sum of the terms of a sequence, which can be either finite or infinite in length."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An arithmetic progression is a sequence in which the difference between any two consecutive terms is a constant."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The constant difference between consecutive terms in an arithmetic progression is called the common difference."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The n-th term of an arithmetic progression with first term a and common difference d is a plus n minus one times d."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the first n terms of an arithmetic progression is n divided by two times the sum of first and last terms."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "First n terms sum of arithmetic progression can also be written as n over two times two a plus n minus one d."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If three numbers a, b, and c are in arithmetic progression, then two b is equal to the sum of a and c."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The arithmetic mean of two numbers a and b is given by the formula a plus b divided by two."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If n numbers are inserted between a and b such that the resulting sequence is an AP, they are called arithmetic means."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of n arithmetic means inserted between two numbers is n times the single arithmetic mean between those numbers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A geometric progression is a sequence in which the ratio of any two consecutive terms is a constant."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The constant ratio between consecutive terms in a geometric progression is called the common ratio."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The n-th term of a geometric progression with first term a and common ratio r is a times r raised to n minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the first n terms of a geometric progression with common ratio r not equal to one is given by a formula."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the first n terms of a GP is a times one minus r raised to n, divided by one minus r."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of an infinite geometric progression is a divided by one minus r, provided the absolute value of r is less than one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If three numbers a, b, and c are in geometric progression, then the square of b is equal to the product of a and c."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The geometric mean of two positive numbers a and b is given by the square root of their product."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If n numbers are inserted between a and b such that the resulting sequence is a GP, they are called geometric means."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of n geometric means inserted between two numbers is equal to the n-th power of their single geometric mean."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For any two distinct positive real numbers, their arithmetic mean is always strictly greater than their geometric mean."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For any two non-negative real numbers, the arithmetic mean is greater than or equal to their geometric mean."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The arithmetic mean and geometric mean are equal if and only if the two non-negative numbers are equal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A sequence is called a harmonic progression if the reciprocals of its terms form an arithmetic progression."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The harmonic mean of two numbers a and b is given by two times their product divided by their sum."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The relationship between arithmetic, geometric, and harmonic means is that the square of geometric mean equals product of other two."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The inequality relating the three means states that arithmetic mean is greater than or equal to geometric mean, which is greater than harmonic mean."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the first n natural numbers is given by the expression n times n plus one, divided by two."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the squares of the first n natural numbers is n times n plus one times two n plus one, divided by six."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the cubes of the first n natural numbers is the square of the sum of first n natural numbers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An arithmetico-geometric progression is a sequence in which each term is the product of corresponding terms of an AP and a GP."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of n terms of an arithmetico-geometric progression can be found using the method of subtracting a shifted version of the series."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A sequence is said to be Fibonacci if its first two terms are one and each subsequent term is sum of two preceding."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In an arithmetic progression, if the common difference is positive, the terms increase, and if negative, the terms decrease."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general term of a sequence can often be found by observing the pattern of the first few terms of the sequence."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If each term of an arithmetic progression is increased by a constant, the resulting sequence is also an arithmetic progression."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If each term of an arithmetic progression is multiplied by a constant, the resulting sequence is also an arithmetic progression."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If each term of a geometric progression is raised to the same power, the resulting sequence is also a geometric progression."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If each term of a geometric progression is multiplied by a non-zero constant, the resulting sequence remains a geometric progression."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the first n odd numbers is equal to the square of n, which represents a simple arithmetic series sum."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the first n even numbers is equal to n times the quantity n plus one, which is an arithmetic series sum."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Infinite geometric series limit exists if and only if its common ratio is strictly between minus one and positive one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The term in an arithmetic progression that is equidistant from the first and last terms is equal to their arithmetic mean."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A series is said to be convergent if the sequence of its partial sums approaches a finite limit as n tends to infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A series is said to be divergent if the sequence of its partial sums does not approach any finite limit."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the coefficients of the terms in the binomial expansion of x plus y raised to n is two raised to n."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The expansion of x plus y plus z raised to n contains n plus one times n plus two over two terms."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance between points (x1, y1) and (x2, y2) is the square root of the sum of squared coordinate differences."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of a point dividing the line segment joining two points internally in ratio m:n use positive sign in section formula."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of a point dividing the line segment joining two points externally in ratio m:n use negative sign in section formula."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The midpoint of a line segment joining two points is obtained by taking the average of their x and y coordinates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The centroid of a triangle is the point of intersection of its medians and divides each median in ratio two to one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The centroid of a triangle with vertices (x1, y1), (x2, y2), and (x3, y3) is the average of its vertex coordinates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The area of a triangle with given vertices is calculated using a determinant formula in Cartesian coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If three points are collinear, the area of the triangle formed by them is equal to zero in coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The slope of a non-vertical line passing through two distinct points is the ratio of difference in y-coordinates to x-coordinates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The slope of a straight line is defined as the tangent of its angle of inclination with the positive x-axis."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two non-vertical lines are parallel if and only if their slopes are equal in the Cartesian coordinate system."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two non-vertical lines are perpendicular if and only if the product of their slopes is equal to negative one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The acute angle theta between two lines with slopes m1 and m2 is obtained using the absolute value tangent formula."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If three points A, B, and C are collinear, then the slope of line segment AB equals the slope of segment BC."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a line parallel to the x-axis at a distance k from it is given by y equals k."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a line parallel to the y-axis at a distance h from it is given by x equals h."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The point-slope form of a line passing through point (x1, y1) with slope m is y minus y1 equals m(x - x1)."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The slope-intercept form of a line with slope m and y-intercept c is given by the equation y equals mx plus c."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intercept form of a line with x-intercept a and y-intercept b is x/a plus y/b equals one in Cartesian plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The normal form of a line is x cos alpha plus y sin alpha equals p, where p is perpendicular distance from origin."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general equation of a first-degree polynomial in two variables x and y always represents a straight line in two dimensions."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The slope of the general straight line Ax plus By plus C equals zero is negative A divided by B, for nonzero B."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The x-intercept and y-intercept of the line Ax plus By plus C equals zero are negative C/A and negative C/B respectively."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The perpendicular distance of a point (x1, y1) from a line Ax plus By plus C equals zero is given by distance formula."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance between two parallel lines Ax + By + C1 = 0 and Ax + By + C2 = 0 uses coefficient root."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of any line passing through the intersection of lines L1 and L2 is represented as L1 plus lambda L2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Three lines are concurrent if the determinant of the coefficients of their linear equations is equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equations of the bisectors of the angles between two intersecting lines are obtained by equating their normalized perpendicular distances."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The acute angle bisector of two lines contains the origin if the constant terms are positive and coefficients product is positive."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The image of a point (x1, y1) in a line mirror Ax plus By plus C equals zero is found using projection."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The foot of the perpendicular from a point (x1, y1) onto a line is the point on line closest to it."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Under a translation of axes, the origin is shifted to a new point while the direction of axes remains unchanged."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the origin is shifted to (h, k), the new coordinates (X, Y) of point (x, y) are x-h and y-k."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Under rotation of axes by angle theta, coordinates transform according to sine and cosine functions of the rotation angle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parametric equation of a line passing through (x1, y1) making angle theta with x-axis is x = x1 + r cos(theta)."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The orthocenter, centroid, and circumcenter of any non-equilateral triangle are collinear and lie on a line called Euler line."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In any triangle, the centroid divides the line segment joining the orthocenter and circumcenter in the ratio of two to one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The incenter of a triangle with vertices (xi, yi) and opposite side lengths a, b, c is calculated using weighted coordinates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The excenters of a triangle are the centers of circles touching one side externally and the other two sides produced."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The area of a polygon with n vertices is calculated using coordinate coordinates in a shoelace determinant formulation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two lines are parallel if the angle between them is zero or one hundred and eighty degrees in coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two lines are perpendicular if the angle between them is ninety degrees, making the product of their slopes negative one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a line parallel to Ax plus By plus C equals zero is Ax plus By plus k equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a line perpendicular to Ax plus By plus C equals zero is Bx minus Ay plus k equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A line is uniquely determined by its slope and a single point on the line in the Cartesian coordinate system."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A line is uniquely determined by two distinct points it passes through in the Cartesian coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The angle of inclination of a line lies in the interval from zero to one hundred and eighty degrees, excluding ninety."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance of a point from the origin is given by the square root of the sum of squares of its coordinates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of the centroid of a triangle are always the arithmetic mean of the coordinates of its vertices."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The locus of a point moving such that its distances from two fixed points are equal is the perpendicular bisector."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The locus of a point moving such that its distance from a fixed point is constant is a circle of that radius."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The slope of a horizontal line is zero, and the slope of a vertical line is undefined in Cartesian coordinates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A line with a positive slope rises from left to right, while a line with a negative slope falls down."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The y-intercept of a line is the y-coordinate of the point where the line intersects the y-axis of Cartesian coordinates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The x-intercept of a line is the x-coordinate of the point where the line intersects the x-axis of Cartesian coordinates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The angle between two lines with equal slopes is zero, which indicates that the lines are parallel or coincident."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of the slopes of two perpendicular lines is negative one, assuming neither line is vertical or horizontal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the x-axis is y equals zero, and the equation of the y-axis is x equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinate axes divide the Cartesian plane into four regions called quadrants, numbered counterclockwise from top right."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The origin is the point where the coordinate axes intersect, and its coordinates are defined as zero comma zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance of a point from the y-axis is its x-coordinate, and from the x-axis is its y-coordinate."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a line passing through the origin is of the form y equals mx, where m is slope."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parametric form of a line is useful for finding points at a given distance from a given point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The angle bisector of two lines is the locus of a point equidistant from both the given lines."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the bisector of the angle containing the origin has the same sign for constant terms in equations."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The orthocenter of a right-angled triangle is the vertex containing the right angle in Cartesian coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The circumcenter of a right-angled triangle is the midpoint of the hypotenuse in Cartesian coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For any triangle, the centroid always lies inside the triangle, regardless of its shape or size."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The orthocenter and circumcenter of an obtuse-angled triangle lie outside the triangle in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In an equilateral triangle, the centroid, incenter, orthocenter, and circumcenter all coincide at a single point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of the centroid of a triangle divide each median in the ratio of two to one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The area of a triangle with vertices on coordinate axes can be expressed using intercepts of the forming lines."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A family of lines is a set of lines satisfying a common geometric condition or parameter value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation L1 plus lambda L2 equals zero represents a family of lines passing through intersection of L1 and L2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The perpendicular distance from origin to the line Ax plus By plus C equals zero is absolute C divided by root."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The foot of the perpendicular from origin to y equals mx plus c has coordinates involving slope and intercept."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The reflection of point (x, y) across the x-axis has coordinates x comma negative y in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The reflection of point (x, y) across the y-axis has coordinates negative x comma y in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The reflection of point (x, y) across the origin has coordinates negative x comma negative y in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The reflection of point (x, y) across the line y equals x has coordinates y comma x in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A circle is the locus of a point which moves such that its distance from a fixed point is constant."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The fixed point is called the center, and the constant distance is called the radius of the circle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The standard equation of a circle with center at the origin and radius r is x square plus y square equals r square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a circle with center (h, k) and radius r is (x - h) square plus (y - k) square equals r square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general equation of a circle is x square plus y square plus 2gx plus 2fy plus c equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The center of the general circle is negative g comma negative f in Cartesian coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The radius of the general circle is the square root of g square plus f square minus c."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general quadratic equation represents a real circle if and only if g square plus f square minus c is non-negative."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If g square plus f square minus c is equal to zero, the circle is called a point circle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If g square plus f square minus c is negative, the circle is imaginary with no real points."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a circle with end points of a diameter (x1, y1) and (x2, y2) is diameter equation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A general second-degree equation in x and y represents a circle if coefficients of x square and y square are equal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A general second-degree equation in x and y represents a circle if the coefficient of xy term is zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intercepts made by the circle on the x-axis is two times the square root of g square minus c."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intercepts made by the circle on the y-axis is two times the square root of f square minus c."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If g square is equal to c, the circle touches the x-axis in the Cartesian coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If f square is equal to c, the circle touches the y-axis in the Cartesian coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a circle touches both axes, then g square equals f square equals c in Cartesian coordinate system."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A point (x1, y1) lies outside, on, or inside a circle depending on whether its power value is positive, zero, or negative."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The power of a point (x1, y1) with respect to a circle is obtained by substituting coordinates into circle equation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The length of the tangent from an external point (x1, y1) to a circle is square root of power value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parametric equations of x square plus y square equals r square are x equals r cos theta and y equals r sin theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parametric equations of (x-h)^2 + (y-k)^2 = r^2 are x = h + r cos theta and y = k + r sin theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent to a circle at a point (x1, y1) on it is T equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent to a circle x square plus y square equals r square at (x1, y1) is xx1 plus yy1 equals r square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent to the general circle at (x1, y1) is xx1 + yy1 + g(x+x1) + f(y+y1) + c = 0."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parametric tangent to circle x square plus y square equals r square is x cos theta plus y sin theta equals r."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The line y equals mx plus c touches circle x^2 + y^2 = r^2 if c^2 equals r^2 times one plus m^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Tangents of slope m to circle x^2 plus y^2 equals r^2 are y equals mx plus minus r times root one plus m^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The normal to a circle at any point on it always passes through the center of the circle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the normal to the circle x square plus y square equals r square at (x1, y1) is xy1 minus yx1 equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of normal to general circle at (x1, y1) is a line passing through (x1, y1) and center."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The chord of contact of tangents drawn from an external point (x1, y1) to a circle is given by T equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a chord of a circle bisected at a given point (x1, y1) is T equals S1."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The polar of a point with respect to a circle is the locus of intersection of tangents at extremities of chords."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the polar of point (x1, y1) with respect to a circle is given by T equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the polar of P passes through Q, then the polar of Q passes through P, called conjugate points."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the pole of line L1 lies on line L2, then the pole of L2 lies on L1, called conjugate lines."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The director circle is the locus of the point of intersection of perpendicular tangents drawn to a given circle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The director circle of x square plus y square equals r square is x square plus y square equals two r square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The radius of the director circle is root two times the radius of the original circle, sharing the same center."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two circles touch each other externally if the distance between their centers is equal to the sum of their radii."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two circles touch each other internally if the distance between their centers is equal to difference of their radii."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two circles intersect at two distinct points if the distance between centers is less than sum and greater than difference."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two circles are nested without touching if the distance between their centers is less than the absolute difference of radii."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two circles are completely separate if the distance between their centers is greater than the sum of their radii."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of common tangents to two separate circles is four, consisting of two direct and two transverse tangents."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of common tangents to two externally touching circles is three, with two direct and one transverse tangent."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of common tangents to two intersecting circles is two, which are both direct common tangents."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of common tangents to two internally touching circles is one, which is a common tangent at contact point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The number of common tangents to two nested circles is zero in Cartesian coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The radical axis of two circles is the locus of a point from which tangents drawn to both circles are equal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the radical axis of two circles S1 equals zero and S2 equals zero is S1 minus S2 equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The radical axis of two circles is always perpendicular to the line joining the centers of the two circles."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The radical axis of two intersecting circles is their common chord in Cartesian coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The radical axis of two touching circles is their common tangent at the point of contact."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The radical center of three circles is the point of intersection of their radical axes taken in pairs."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The lengths of tangents drawn from the radical center to all three circles are equal in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If three circles have collinear centers, their radical axes are parallel and no radical center exists."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two circles are orthogonal if the square of distance between centers equals the sum of squares of their radii."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The condition for orthogonality of two general circles is 2g1g2 plus 2f1f2 equals c1 plus c2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The family of circles passing through the intersection of a circle S and a line L is S plus lambda L equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The family of circles passing through the intersection of two circles S1 and S2 is S1 plus lambda S2 equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The family of circles passing through two points (x1, y1) and (x2, y2) has a specific determinant equation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A circle touching a line L equals zero at point (x1, y1) is represented by point circle plus lambda L equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The common chord of two intersecting circles is the line segment joining their points of intersection."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The length of the common chord of two intersecting circles is twice the perpendicular distance from center to chord."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The angle of intersection of two circles is the angle between their tangents at the point of intersection."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If two circles are orthogonal, the angle of intersection between them is ninety degrees in Cartesian plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The locus of the midpoint of a chord of a circle which subtends a constant angle at center is concentric circle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A parabola is the locus of a point whose distance from focus equals its distance from directrix."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The eccentricity of a parabola is equal to one in Cartesian coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The standard equation of a parabola opening to the right is y square equals four a x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The focus of the standard parabola y square equals four a x is a comma zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the directrix of the standard parabola y square equals four a x is x plus a equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The vertex of the standard parabola y square equals four a x is the origin zero comma zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The axis of the standard parabola y square equals four a x is the line y equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The latus rectum of a parabola is the chord passing through focus and perpendicular to its axis."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The length of the latus rectum of the standard parabola y square equals four a x is four a."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The extremities of the latus rectum of standard parabola are a comma two a and a comma negative two a."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The focal distance of any point (x, y) on the parabola y square equals four a x is x plus a."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A focal chord is any chord of a parabola that passes through the focus of the parabola."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the coordinates of one end of a focal chord are (at1^2, 2at1), the other end is (at2^2, 2at2) with t1*t2 = -1."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The length of a focal chord with parameter t at one end is a times t plus one over t squared."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The semi-latus rectum of a parabola is the harmonic mean of the segments of any focal chord."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parametric coordinates of any point on the parabola y square equals four a x are at square comma two at."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A point (x1, y1) lies outside, on, or inside the parabola according to whether y1 square minus 4ax1 is positive, zero, or negative."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent to the parabola y square equals four a x at (x1, y1) is yy1 equals 2a(x + x1)."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent to the parabola at parametric point t is ty equals x plus at square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The slope of the tangent to the parabola y square equals four a x at parametric point t is one over t."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent with slope m to the parabola y square equals four a x is y equals mx plus a/m."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The condition for the line y equals mx plus c to be tangent to y square equals four a x is c equals a/m."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The point of contact of the tangent y equals mx plus a/m to the parabola is a/m^2 comma 2a/m."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the normal to the parabola y square equals four a x at (x1, y1) is y-y1 = -y1/2a*(x-x1)."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the normal to the parabola at parametric point t is y plus tx equals 2at plus at cube."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The normal with slope m to parabola y^2 = 4ax is y equals mx minus 2am minus am^3."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Three normals can be drawn from a point to a parabola, and the sum of their slopes is zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the ordinates of the feet of three co-normal points on a parabola is always zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The centroid of the triangle formed by three co-normal points on a parabola lies on the axis of the parabola."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The circle passing through three co-normal points on a parabola also passes through the vertex of the parabola."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The chord of contact of tangents drawn from an external point (x1, y1) to a parabola is yy1 equals 2a(x + x1)."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the chord of a parabola bisected at a given point (x1, y1) is T equals S1."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The polar of a point with respect to a parabola is the line of contact if the point lies outside."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangents at the extremities of any focal chord of a parabola intersect at right angles on the directrix."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The angle between the tangents drawn from any point on the directrix to a parabola is ninety degrees."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The semi-latus rectum is the harmonic mean of the two parts of a focal chord of a parabola."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The circle described on any focal chord of a parabola as diameter touches the directrix of the parabola."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The circle described on any focal distance of a point on a parabola as diameter touches tangent at vertex."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The orthocenter of the triangle formed by three tangents to a parabola lies on the directrix of the parabola."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The circumcircle of the triangle formed by three tangents to a parabola passes through the focus of the parabola."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The area of the triangle formed by three points on a parabola is twice area of triangle formed by tangents."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The reflection property of a parabola states that light rays parallel to the axis reflect through the focus."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent at any point on a parabola bisects the angle between the focal distance and perpendicular to directrix."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The portion of a tangent to a parabola intercepted between point of contact and directrix subtends right angle at focus."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The locus of the feet of perpendiculars from the focus of a parabola upon its tangents is tangent at vertex."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The locus of the image of the focus of a parabola in any tangent is the directrix of the parabola."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The length of the intercept made by a parabola on the line y equals mx plus c is calculated algebraically."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two parabolas are equal if and only if they have the same length of latus rectum in coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parabola y square equals negative four a x opens to the left with focus negative a comma zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parabola x square equals four a y opens upwards with focus zero comma a in coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An ellipse is the locus of a point whose distance from a focus bears constant ratio e less than one to directrix."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The eccentricity e of an ellipse is strictly less than one and greater than zero in Cartesian geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The standard equation of an ellipse is x square over a square plus y square over b square equals one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a is greater than b, the major axis of the ellipse lies along the x-axis with length 2a."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a is greater than b, the minor axis of the ellipse lies along the y-axis with length 2b."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The relation between the semi-major axis a, semi-minor axis b, and eccentricity e is b square equals a square times one minus e square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of the foci of standard ellipse with major axis horizontal are plus minus ae comma zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equations of the directrices of standard ellipse with major axis horizontal are x equals plus minus a over e."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The length of the latus rectum of the standard ellipse is two b square divided by a in coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the focal distances of any point on an ellipse is constant and equal to major axis length."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The auxiliary circle of an ellipse is the circle described on the major axis of the ellipse as diameter."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the auxiliary circle of the standard ellipse is x square plus y square equals a square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The eccentric angle of a point on an ellipse is the angle made by the corresponding point on auxiliary circle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parametric coordinates of any point on the standard ellipse are a cos theta comma b sin theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A point (x1, y1) lies outside, on, or inside an ellipse depending on whether S1 value is positive, zero, or negative."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent to the standard ellipse at point (x1, y1) is xx1/a^2 plus yy1/b^2 equals one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent to the ellipse at parametric point theta is x cos theta/a plus y sin theta/b equals one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent with slope m to the standard ellipse is y equals mx plus minus root a^2 m^2 + b^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The condition for the line y equals mx plus c to be tangent to ellipse is c square equals a^2 m^2 + b^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The director circle of an ellipse is the locus of the point of intersection of perpendicular tangents to ellipse."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the director circle of the standard ellipse is x square plus y square equals a square plus b square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the normal to the standard ellipse at point (x1, y1) is a^2 x/x1 minus b^2 y/y1 equals a^2 minus b^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the normal to the ellipse at parametric point theta is ax sec theta minus by cosec theta equals a^2 - b^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the normal with slope m to the standard ellipse uses coefficients of major and minor semi-axes."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The maximum number of normals that can be drawn from any point to an ellipse is four in Cartesian plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the eccentric angles of the feet of four co-normal points on an ellipse is an odd multiple of pi."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The chord of contact of tangents drawn from an external point (x1, y1) to an ellipse is T equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the chord of an ellipse bisected at a given point (x1, y1) is T equals S1."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The polar of a point with respect to an ellipse is represented by the equation T equals zero in coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the eccentricity of an ellipse approaches zero, the ellipse approaches a circle with foci coinciding at center."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The focal distances of point P(x, y) on standard ellipse are a plus ex and a minus ex in coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent at any point on an ellipse is equally inclined to the focal distances of that point on curve."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The reflection property of an ellipse states that light from one focus reflects through the other focus of ellipse."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of the perpendicular distances from the foci to any tangent of an ellipse is equal to b square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The locus of the feet of perpendiculars from foci upon any tangent to an ellipse is the auxiliary circle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The circle described on the focal distance of any point on an ellipse as diameter touches auxiliary circle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two ellipses are similar if they have the same eccentricity and their axes are in the same ratio."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The area of an ellipse with semi-axes a and b is given by pi times a times b in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The length of the semi-minor axis is the geometric mean of the segments of the major axis cut by focus."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent at the vertices of an ellipse are parallel to the minor axis of the ellipse in Cartesian plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The normal at any point on an ellipse bisects the internal angle between the focal radii of that point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The vertices of an ellipse are the points where the ellipse intersects its major axis in coordinate plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The center of an ellipse is the midpoint of the line segment joining the two foci of the ellipse."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance between the two foci of the standard ellipse is equal to two times a times e."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance between the two directrices of the standard ellipse is equal to two times a divided by e."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The perimeter of an ellipse cannot be expressed in terms of elementary functions and requires elliptic integrals."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of the extremities of the minor axis of standard ellipse are zero comma plus minus b."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of the extremities of the major axis of standard ellipse are plus minus a comma zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent at the end of latus rectum of ellipse intersects major axis at point a/e comma zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The lines joining the foci to any point on the ellipse are called the focal vectors of that point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A hyperbola is the locus of a point whose distance from focus bears constant ratio e greater than one to directrix."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The eccentricity e of a hyperbola is strictly greater than one in Cartesian coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The standard equation of a hyperbola is x square over a square minus y square over b square equals one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The transverse axis of the hyperbola lies along the x-axis with length two a in standard form."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The conjugate axis of the hyperbola lies along the y-axis with length two b in standard form."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The relation between semi-transverse axis a, semi-conjugate axis b, and eccentricity e is b square equals a square times e square minus one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of the foci of standard hyperbola are plus minus ae comma zero in Cartesian plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equations of the directrices of standard hyperbola are x equals plus minus a over e in Cartesian plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The length of the latus rectum of the standard hyperbola is two b square divided by a in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The absolute difference of the focal distances of any point on a hyperbola is constant and equal to transverse axis."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The auxiliary circle of a hyperbola is the circle described on the transverse axis of the hyperbola as diameter."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the auxiliary circle of the standard hyperbola is x square plus y square equals a square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parametric coordinates of any point on the standard hyperbola are a sec theta comma b tan theta."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A point (x1, y1) lies outside, on, or inside a hyperbola depending on whether S1 is negative, zero, or positive."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent to the standard hyperbola at point (x1, y1) is xx1/a^2 minus yy1/b^2 equals one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent to the hyperbola at parametric point theta is x sec theta/a minus y tan theta/b equals one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the tangent with slope m to the standard hyperbola is y equals mx plus minus root a^2 m^2 - b^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The condition for the line y equals mx plus c to be tangent to hyperbola is c square equals a^2 m^2 - b^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The director circle of a hyperbola is the locus of the point of intersection of perpendicular tangents to hyperbola."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the director circle of standard hyperbola is x square plus y square equals a square minus b square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The director circle of a hyperbola is real if a is greater than b, and imaginary if a is less than b."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the normal to the standard hyperbola at point (x1, y1) is a^2 x/x1 plus b^2 y/y1 equals a^2 plus b^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the normal to the hyperbola at parametric point theta is ax cos theta plus by cot theta equals a^2 + b^2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The asymptotes of a hyperbola are lines passing through center which the curve approaches but never touches at infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equations of the asymptotes of the standard hyperbola are y equals plus minus b over a times x."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The angle between the asymptotes of the standard hyperbola is two times inverse tangent of b over a."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A hyperbola is called a rectangular hyperbola if the lengths of transverse and conjugate axes are equal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a rectangular hyperbola with axes along coordinate axes is x square minus y square equals a square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The eccentricity of any rectangular hyperbola is always equal to the square root of two in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a rectangular hyperbola referred to its asymptotes as coordinate axes is x times y equals c square."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The parametric coordinates of any point on rectangular hyperbola xy equals c square are ct comma c over t."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent to rectangular hyperbola xy equals c square at point t is x plus y t square equals two c t."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The normal to rectangular hyperbola xy equals c square at point t is x t cube minus y t equals c(t^4 - 1)."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The conjugate hyperbola of standard hyperbola has equation y square over b square minus x square over a square equals one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If e1 and e2 are eccentricities of a hyperbola and its conjugate, then one/e1^2 plus one/e2^2 equals one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The chord of contact of tangents drawn from an external point (x1, y1) to a hyperbola is T equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The polar of a point with respect to a hyperbola is represented by the equation T equals zero in coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The tangent at any point on a hyperbola bisects the internal angle between the focal radii of that point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of the perpendicular distances from any point on a hyperbola to its asymptotes is a constant value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The portion of any tangent to a hyperbola intercepted between the asymptotes is bisected at the point of contact."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The area of the triangle formed by any tangent to a hyperbola and its asymptotes is constant and equals ab."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The foci of a hyperbola and its conjugate hyperbola form the vertices of a square in Cartesian coordinate geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The director circle of a rectangular hyperbola is a point circle located at the origin in Cartesian coordinates."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The asymptotes of a rectangular hyperbola are perpendicular to each other, which defines its rectangular geometric property."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The focal distances of point P(x, y) on standard hyperbola are ex plus a and ex minus a for positive branch."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The three mutually perpendicular coordinate planes in three-dimensional space divide the entire space into eight regions called octants."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of a point in three-dimensional Cartesian space are represented by an ordered triplet x, y, and z."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance between two points (x1, y1, z1) and (x2, y2, z2) in 3D space is root of coordinate differences sum."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of a point dividing the line segment joining two points internally in ratio m:n use positive sign in 3D."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of a point dividing the line segment joining two points externally in ratio m:n use negative sign in 3D."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of the centroid of a triangle with vertices (xi, yi, zi) are averages of respective coordinates in 3D."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The centroid of a tetrahedron with given vertices is the average of coordinates of its four vertices in 3D space."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If alpha, beta, and gamma are angles made by a line with positive axes, their cosines are direction cosines."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of the squares of the direction cosines of any line in three-dimensional space is always equal to one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The direction ratios of a line are any three numbers which are proportional to the direction cosines of the line."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a, b, and c are direction ratios of a line, then its direction cosines are obtained by dividing by root sum."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The direction cosines of the x-axis are one, zero, zero; of y-axis are zero, one, zero; of z-axis are zero, zero, one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The angle theta between two lines with direction cosines l1, m1, n1 and l2, m2, n2 is given by cosine formula."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two lines in three dimensions are perpendicular to each other if and only if the sum of products of direction cosines is zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two lines in three dimensions are parallel to each other if and only if their direction cosines are equal or proportional."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The projection of a line segment joining two points on a line with given direction cosines uses coordinate differences product."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The vector equation of a straight line passing through a given point with position vector a and parallel to vector b is vector equation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The Cartesian equations of a line passing through (x1, y1, z1) with direction cosines l, m, n are symmetric equations."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two lines in space that are neither intersecting nor parallel are called skew lines in three-dimensional geometry."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The shortest distance between two skew lines is the projection of the line segment joining any two points along perpendicular vector."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The shortest distance between two skew lines is zero if and only if the two lines intersect in space."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance between two parallel lines in three-dimensional space is calculated using vector cross product divided by magnitude."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The vector equation of a plane at distance d from origin with normal unit vector n is r dot n equals d."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The general equation of a plane in three-dimensional Cartesian coordinate system is Ax plus By plus Cz plus D equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a plane passing through a point (x1, y1, z1) is A(x-x1) + B(y-y1) + C(z-z1) = 0."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of a plane passing through three non-collinear points is represented by a determinant of coordinate differences equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intercept form of the equation of a plane with intercepts a, b, c is x/a + y/b + z/c = 1."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of any plane passing through the intersection of two planes P1 and P2 is P1 plus lambda P2."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The angle between two planes is defined as the angle between their respective normal vectors in three-dimensional space."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two planes are perpendicular to each other if the dot product of their normal vectors is equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two planes are parallel to each other if their normal vectors are proportional in three-dimensional coordinate system."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The angle between a line and a plane is the complement of the angle between the line and the plane normal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The perpendicular distance of a point (x1, y1, z1) from plane Ax plus By plus Cz plus D equals zero is distance formula."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distance between two parallel planes Ax+By+Cz+D1=0 and Ax+By+Cz+D2=0 is absolute difference of constants divided by normal magnitude."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A line and a plane are parallel if the dot product of the line direction vector and plane normal is zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A line is perpendicular to a plane if the direction vector of line is parallel to normal vector of plane."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of the foot of the perpendicular from origin to plane Ax+By+Cz+D=0 can be calculated using normal direction."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The image of a point in a plane is located at the same distance behind the plane along the normal line."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Three planes intersect at a single point if the determinant of the coefficients of their equations is non-zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the intersection of three planes forms a line, the planes are said to belong to a coaxial system."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The equation of the xy-plane is z equals zero, of yz-plane is x equals zero, and of zx-plane is y equals zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of any point on the z-axis are represented in the form of zero comma zero comma z."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of any point on the x-axis are represented in the form of x comma zero comma zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The coordinates of any point on the y-axis are represented in the form of zero comma y comma zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The perpendicular distance of point (x, y, z) from the xy-plane is equal to the absolute value of z."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of a function at a point is independent of the value of the function at that point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A limit is called a one-sided limit when the variable approaches the point from only one direction."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The left-hand limit is evaluated by approaching the given point from values strictly less than the point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The right-hand limit is evaluated by approaching the given point from values strictly greater than the point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the left-hand and right-hand limits at a point are unequal, the limit does not exist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The expression zero divided by zero is one of the seven standard indeterminate forms in calculus."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The expression infinity divided by infinity is an indeterminate form that can often be simplified using algebraic techniques."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The expression zero times infinity is an indeterminate form that can be rewritten as zero divided by zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The expression infinity minus infinity is an indeterminate form because the rates of divergence may differ."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The expression one raised to the power infinity is an indeterminate form commonly solved using logarithms."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The expression zero raised to the power zero is an indeterminate form encountered in limits of exponential functions."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The expression infinity raised to the power zero is an indeterminate form that requires logarithmic transformation to evaluate."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $x^n$ minus $a^n$ divided by $x$ minus $a$ as $x$ approaches $a$ is $n$ times $a^{n-1}$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For any real number $n$, the limit as $x$ approaches $a$ of $(x^n-a^n)/(x-a)$ is equal to $n a^{n-1}$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of sine $x$ divided by $x$ as $x$ approaches zero is equal to one, using radian measure."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of tangent $x$ divided by $x$ as $x$ approaches zero is equal to one, using radian measure."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of one minus cosine $x$ divided by $x$ as $x$ approaches zero is equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $e$ raised to $x$ minus one divided by $x$ as $x$ approaches zero is one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of natural log of one plus $x$ divided by $x$ as $x$ approaches zero is one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $a$ raised to $x$ minus one divided by $x$ as $x$ approaches zero is natural log of $a$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The Squeeze Theorem states that if a function is bounded between two others, their limits at a point are equal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Sandwich Theorem is useful for finding the limit of trigonometric functions bounded by known algebraic functions."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $f(x) \le g(x)$ near $a$, then the limit of $f(x)$ is less than or equal to the limit of $g(x)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "L'Hopital's Rule states that the limit of a quotient of functions equals the limit of the quotient of their derivatives."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "L'Hopital's Rule can only be applied when the limit yields the indeterminate form zero over zero or infinity over infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of a sum of two functions is equal to the sum of their individual limits, if they exist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of a difference of two functions is equal to the difference of their individual limits, if they exist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of a product of two functions is equal to the product of their individual limits, if they exist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of a quotient of two functions is the quotient of their limits, provided the denominator limit is non-zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of a constant times a function is equal to the constant times the limit of the function."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A function $f(x)$ is continuous at a point if the limit exists and equals the function value at that point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the limit of a function at a point is infinity, the line $x$ equals that point is a vertical asymptote."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the limit of a function as $x$ approaches infinity is a constant $L$, the line $y$ equals $L$ is a horizontal asymptote."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For polynomial functions, the limit as $x$ approaches any real number is found by direct substitution."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "To evaluate algebraic limits at infinity, divide the numerator and denominator by the highest power of $x$ in the denominator."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of the absolute value of $x$ divided by $x$ as $x$ approaches zero does not exist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of sine of one over $x$ as $x$ approaches zero does not exist due to infinite oscillation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A function can have at most one limit at a given point, which means the limit is unique if it exists."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For rational functions, if the denominator limit is non-zero, the limit is evaluated by direct substitution."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of the greatest integer function of $x$ as $x$ approaches any integer does not exist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of the fractional part of $x$ as $x$ approaches any integer does not exist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A limit of the form one to the power infinity can be evaluated using the formula $e$ to the power of the limit."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit as $x$ approaches zero of $(1+x)$ raised to the power of one over $x$ is equal to $e$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit as $x$ approaches infinity of $(1 + 1/x)$ raised to the power of $x$ is equal to $e$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $\cos x$ as $x$ approaches zero is equal to one, which can be verified by direct substitution."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $f(x)$ is an even function, the limit as $x$ approaches zero of $f(x)$ divided by $x$ might not exist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $(1 - \cos x) / x^2$ as $x$ approaches zero is equal to one-half."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Rationalizing the numerator or denominator is a common algebraic method used to evaluate limits containing square roots."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Factoring the numerator and denominator is a standard algebraic method to eliminate the $0/0$ indeterminate form."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of a composite function $f(g(x))$ is $f(L)$ if $f$ is continuous and the limit of $g(x)$ is $L$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the left-hand limit is positive infinity and the right-hand limit is negative infinity, the limit does not exist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $\cot x$ as $x$ approaches zero from the right is equal to positive infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $\csc x$ as $x$ approaches zero from the left is equal to negative infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $\ln x$ as $x$ approaches zero from the right is equal to negative infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $e^x$ as $x$ approaches negative infinity is equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $e^x$ as $x$ approaches positive infinity is equal to positive infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $f(x) \le g(x) \le h(x)$ and both $f(x)$ and $h(x)$ approach $L$, then $g(x)$ must also approach $L$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit as $x$ approaches zero of $\sin(ax)/x$ is equal to $a$, where $a$ is a constant."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit as $x$ approaches zero of $\tan(ax)/x$ is equal to $a$, where $a$ is a constant."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit as $x$ approaches zero of $\sin(ax)/\sin(bx)$ is equal to $a/b$, provided $b$ is non-zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit as $x$ approaches zero of $\tan(ax)/\tan(bx)$ is equal to $a/b$, provided $b$ is non-zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of a polynomial function as $x$ approaches infinity is determined by its highest degree term."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A vertical asymptote occurs where a function approaches positive or negative infinity as $x$ approaches a finite value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A horizontal asymptote represents the behavior of a function as the independent variable approaches positive or negative infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For a rational function, if the degree of the numerator is less than the denominator, the horizontal asymptote is $y=0$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For a rational function, if the degree of the numerator equals the denominator, the horizontal asymptote is the ratio of leading coefficients."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For a rational function, if the degree of the numerator exceeds the denominator, no horizontal asymptote exists."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Limits of trigonometric functions often require rewriting terms using standard identities before evaluating the limit."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $\cos(1/x)$ as $x$ approaches zero does not exist because the function oscillates infinitely between $-1$ and $1$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $x \sin(1/x)$ as $x$ approaches zero is equal to zero, which can be proved using the Squeeze Theorem."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $x^2 \cos(1/x)$ as $x$ approaches zero is equal to zero, proved by the Squeeze Theorem."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit as $x$ approaches $a$ of the $n$-th root of $f(x)$ is the $n$-th root of the limit of $f(x)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Substitution of $x = a + h$ as $h$ approaches zero is a useful technique to evaluate complex limits."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $(\ln(1+ax))/x$ as $x$ approaches zero is equal to $a$, where $a$ is any real number."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $(a^x - b^x)/x$ as $x$ approaches zero is equal to the natural logarithm of $a/b$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $(\cos(ax) - \cos(bx))/x^2$ as $x$ approaches zero is $(b^2 - a^2)/2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a limit is of the form $0/0$, applying L'Hopital's Rule repeatedly is valid as long as indeterminate forms persist."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $\sec x$ as $x$ approaches $\pi/2$ from the left is positive infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The limit of $\sec x$ as $x$ approaches $\pi/2$ from the right is negative infinity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a function is bounded, its limit at infinity may or may not exist, as seen with $\sin x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of a function represents the instantaneous rate of change of the dependent variable with respect to the independent variable."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Geometrically, the derivative of a function at a point is the slope of the tangent line to the curve at that point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The process of finding the derivative of a function is called differentiation, which is the inverse operation of integration."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The first principle of derivative defines the derivative of $f(x)$ as the limit of $[f(x+h) - f(x)]/h$ as $h$ approaches zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A function is differentiable at a point if the left-hand derivative and the right-hand derivative at that point are equal and finite."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $x^n$ with respect to $x$ is $n x^{n-1}$ for any real number $n$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the sine function $\sin x$ with respect to $x$ is the cosine function $\cos x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the cosine function $\cos x$ with respect to $x$ is negative sine function $-\sin x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the tangent function $\tan x$ with respect to $x$ is secant squared $x$, which is $\sec^2 x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the cosecant function $\csc x$ with respect to $x$ is negative cosecant $x$ times cotangent $x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the secant function $\sec x$ with respect to $x$ is secant $x$ times tangent $x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the cotangent function $\cot x$ with respect to $x$ is negative cosecant squared $x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the natural exponential function $e^x$ with respect to $x$ is the function $e^x$ itself."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $a^x$ with respect to $x$ is $a^x$ times the natural logarithm of $a$, for positive $a$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the natural logarithmic function $\ln x$ with respect to $x$ is one divided by $x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of log of $x$ to base $a$ with respect to $x$ is one divided by $x \ln a$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The constant multiple rule states that the derivative of $c$ times $f(x)$ is $c$ times the derivative of $f(x)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum rule states that the derivative of the sum of two functions is the sum of their individual derivatives."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The difference rule states that the derivative of the difference of two functions is the difference of their individual derivatives."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product rule states that the derivative of $f(x)g(x)$ is $f(x)g'(x)$ plus $g(x)f'(x)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The quotient rule states that the derivative of $f(x)/g(x)$ is $[g(x)f'(x) - f(x)g'(x)]$ divided by $g(x)$ squared."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The chain rule is used to find the derivative of a composite function by differentiating the outer function and multiplying by the inner derivative."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a function is not continuous at a point, it cannot be differentiable at that point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The absolute value function $f(x) = |x|$ is continuous at $x=0$ but not differentiable at $x=0$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Differentiability implies continuity, which is a fundamental theorem in calculus that does not work in the reverse direction."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A sharp corner or cusp on the graph of a function indicates a point where the function is not differentiable."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A vertical tangent line on the graph of a function indicates that the derivative at that point is undefined."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of a constant function is zero because a constant value does not change with respect to any variable."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of a linear function $f(x) = ax + b$ is the constant $a$, which is its slope."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The power rule for differentiation applies to any real number exponent, including negative numbers and fractions."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The Leibniz notation for the derivative of $y$ with respect to $x$ is written as $dy/dx$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The prime notation for the derivative of a function $f(x)$ is written as $f'(x)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The second derivative of a function is the derivative of its first derivative, representing the rate of change of slope."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The second derivative of a function is often used to determine the concavity of its graph."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the first derivative of a function is positive on an interval, the function is increasing on that interval."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the first derivative of a function is negative on an interval, the function is decreasing on that interval."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A critical point of a function occurs where its derivative is either zero or undefined."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $f'(c) = 0$ and $f''(c) > 0$, the function has a local minimum at $x = c$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $f'(c) = 0$ and $f''(c) < 0$, the function has a local maximum at $x = c$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\sin(ax+b)$ with respect to $x$ is $a \cos(ax+b)$ by the chain rule."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\cos(ax+b)$ with respect to $x$ is $-a \sin(ax+b)$ by the chain rule."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\tan(ax+b)$ with respect to $x$ is $a \sec^2(ax+b)$ by the chain rule."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\ln(ax+b)$ with respect to $x$ is $a$ divided by $ax+b$ for valid domains."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $e^{ax+b}$ with respect to $x$ is $a e^{ax+b}$ by the chain rule."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Implicit differentiation is used to find the derivative when the dependent variable cannot be easily isolated."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the inverse function $f^{-1}(x)$ is one divided by $f'(f^{-1}(x))$, provided the denominator is non-zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\arcsin x$ with respect to $x$ is one divided by the square root of one minus $x^2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\arccos x$ with respect to $x$ is negative one divided by the square root of one minus $x^2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\arctan x$ with respect to $x$ is one divided by one plus $x^2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\text{arccot } x$ with respect to $x$ is negative one divided by one plus $x^2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\text{arcsec } x$ with respect to $x$ is one divided by absolute $x$ times square root of $x^2-1$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\text{arccsc } x$ with respect to $x$ is negative one divided by absolute $x$ times square root of $x^2-1$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Parametric differentiation is used to find $dy/dx$ when $x$ and $y$ are both functions of a third variable $t$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The formula for parametric differentiation is $dy/dx$ equals $(dy/dt)$ divided by $(dx/dt)$, provided $dx/dt$ is non-zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Logarithmic differentiation is a technique that simplifies finding derivatives of products, quotients, and variable exponents."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For logarithmic differentiation, we first take the natural logarithm of both sides and then differentiate implicitly."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $u(x)$ raised to $v(x)$ requires logarithmic differentiation or rewriting as $e$ to the power $v(x)\ln u(x)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A function is differentiable on an open interval if it is differentiable at every point in that interval."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A function is differentiable on a closed interval if it is differentiable on the open interval and one-sided derivatives exist at endpoints."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $f(x) + g(x)$ at $x=a$ requires both functions to be differentiable at $x=a$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $f(x)$ is differentiable and $g(x)$ is non-differentiable at $a$, their sum $f(x)+g(x)$ is non-differentiable at $a$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If both $f(x)$ and $g(x)$ are non-differentiable at $a$, their sum $f(x)+g(x)$ can still be differentiable at $a$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $f(x)$ is differentiable and $g(x)$ is non-differentiable at $a$, their product $f(x)g(x)$ can be differentiable at $a$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The product of two non-differentiable functions at a point can result in a function that is differentiable at that point."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of an even function is an odd function, which can be proved using the chain rule."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of an odd function is an even function, which can be proved using the chain rule."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of a periodic function with period $T$ is also a periodic function with the same period $T$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $f(x) = x |x|$ is equal to $2|x|$ for all real numbers, which is continuous everywhere."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $f(x) = [x]$ (greatest integer function) is zero at all non-integer points and undefined at integer points."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $f(x) = \{x\}$ (fractional part function) is one at all non-integer points and undefined at integer points."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Rolles Theorem states that if a function is continuous on $[a,b]$ and differentiable on $(a,b)$ with $f(a)=f(b)$, then $f'(c)=0$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Lagrange Mean Value Theorem states that there exists a $c$ in $(a,b)$ such that $f'(c) = [f(b)-f(a)]/(b-a)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Lagrange Mean Value Theorem is a generalization of Rolles Theorem where the endpoint values do not need to be equal."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the function $y = \sqrt{x}$ with respect to $x$ is one divided by two times $\sqrt{x}$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of the function $y = 1/x$ with respect to $x$ is negative one divided by $x^2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For a position function $s(t)$, its first derivative with respect to time represents velocity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For a position function $s(t)$, its second derivative with respect to time represents acceleration."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\sin^2 x$ with respect to $x$ is $2 \sin x \cos x$, which equals $\sin 2x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\cos^2 x$ with respect to $x$ is $-2 \sin x \cos x$, which equals $-\sin 2x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\tan^2 x$ with respect to $x$ is $2 \tan x \sec^2 x$ using the chain rule."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\ln(\cos x)$ with respect to $x$ is negative tangent of $x$ for valid domains."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\ln(\sin x)$ with respect to $x$ is cotangent of $x$ for valid domains."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\ln(\sec x + \tan x)$ with respect to $x$ is equal to $\sec x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\ln(\csc x - \cot x)$ with respect to $x$ is equal to $\csc x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $e^{\sin x}$ with respect to $x$ is $\cos x$ times $e^{\sin x}$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $e^{\cos x}$ with respect to $x$ is $-\sin x$ times $e^{\cos x}$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $x^x$ with respect to $x$ is $x^x$ times one plus natural log of $x$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $(\ln x)^x$ with respect to $x$ is $(\ln x)^x [\ln(\ln x) + 1/\ln x]$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\sin(x^\circ)$ with respect to $x$ is $(\pi/180) \cos(x^\circ)$ because angles must be in radians."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The derivative of $\cos(x^\circ)$ with respect to $x$ is $-(\pi/180) \sin(x^\circ)$ because angles must be in radians."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A mathematical statement is a declarative sentence that is either definitely true or definitely false, but not both."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Sentences that are exclamatory, interrogative, imperative, or optative are not considered mathematical statements."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A simple statement is a statement that cannot be broken down into two or more simpler statements."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A compound statement is formed by combining two or more simple statements using logical connectives."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The words 'and', 'or', 'if...then', and 'if and only if' are called logical connectives."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of a statement $p$ is denoted by $\sim p$ and has the opposite truth value of $p$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The conjunction of statements $p$ and $q$, denoted $p \wedge q$, is true only if both $p$ and $q$ are true."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The disjunction of statements $p$ and $q$, denoted $p \vee q$, is false only if both $p$ and $q$ are false."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The inclusive 'or' means that at least one of the two statements is true, and possibly both are true."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The exclusive 'or' means that exactly one of the two statements is true, but not both."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A conditional statement is of the form 'if $p$ then $q$', denoted by $p \to q$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In the conditional statement $p \to q$, $p$ is called the hypothesis or antecedent, and $q$ is the consequent."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A conditional statement $p \to q$ is false only when $p$ is true and $q$ is false."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The converse of the conditional statement $p \to q$ is the statement $q \to p$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The contrapositive of the conditional statement $p \to q$ is the statement $\sim q \to \sim p$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The inverse of the conditional statement $p \to q$ is the statement $\sim p \to \sim q$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A conditional statement and its contrapositive always have the same truth values, making them logically equivalent."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The converse and the inverse of a conditional statement are logically equivalent to each other."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A biconditional statement is of the form '$p$ if and only if $q$', denoted by $p \leftrightarrow q$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A biconditional statement $p \leftrightarrow q$ is true when both $p$ and $q$ have the same truth value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of the conjunction $p \wedge q$ is logically equivalent to $\sim p \vee \sim q$ by De Morgan's laws."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of the disjunction $p \vee q$ is logically equivalent to $\sim p \wedge \sim q$ by De Morgan's laws."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of the conditional statement $p \to q$ is logically equivalent to $p \wedge \sim q$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of the biconditional statement $p \leftrightarrow q$ is logically equivalent to $(p \wedge \sim q) \vee (q \wedge \sim p)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A tautology is a compound statement that is always true, regardless of the truth values of its components."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A contradiction or fallacy is a compound statement that is always false, regardless of the truth values of its components."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A contingency is a compound statement that can be either true or false depending on its component values."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The logical connective 'and' is associated with the intersection of sets in set theory."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The logical connective 'or' is associated with the union of sets in set theory."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of a statement is associated with the complement of a set in set theory."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Quantifiers are phrases like 'there exists' or 'for all' that specify the quantity of specimens."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The universal quantifier is 'for all', denoted by an inverted letter A, meaning every element satisfies a property."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The existential quantifier is 'there exists', denoted by a backward letter E, meaning at least one element satisfies a property."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of a statement with 'for all' is a statement containing 'there exists' with the negated property."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of a statement with 'there exists' is a statement containing 'for all' with the negated property."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A statement can be proved valid using direct proof, contrapositive proof, contradiction proof, or by counterexample."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A counterexample is a specific case that shows a general mathematical statement is false."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In proof by contradiction, we assume the negation of the statement is true and derive an absurdity."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In proof by contrapositive, we prove the statement 'if $p$ then $q$' by proving 'if not $q$ then not $p$'."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The truth table of a compound statement with $n$ simple statements has two raised to the power $n$ rows."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The statement $p \vee \sim p$ is a tautology, representing the law of excluded middle."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The statement $p \wedge \sim p$ is a contradiction, representing the law of non-contradiction."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A conditional statement $p \to q$ can also be expressed as 'not $p$ or $q$'."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of the statement 'Every natural number is an integer' is 'There exists a natural number that is not an integer'."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The negation of the statement 'Some real numbers are rational' is 'All real numbers are irrational'."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two compound statements are logically equivalent if they have identical truth values in every row of their truth table."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The biconditional statement $p \leftrightarrow q$ is logically equivalent to $(p \to q) \wedge (q \to p)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In mathematical logic, the statement 'if $p$ then $q$' is also written as '$p$ is sufficient for $q$'."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In mathematical logic, the statement 'if $p$ then $q$' is also written as '$q$ is necessary for $p$'."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The statement $p \to (p \vee q)$ is a tautology, which is known as the law of addition."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The statement $(p \wedge q) \to p$ is a tautology, which is known as the law of simplification."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The implication $(p \wedge (p \to q)) \to q$ is a tautology, known as Modus Ponens."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The implication $(\sim q \wedge (p \to q)) \to \sim p$ is a tautology, known as Modus Tollens."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The implication $((p \to q) \wedge (q \to r)) \to (p \to r)$ is a tautology, known as the hypothetical syllogism."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The connective 'or' in the statement 'You can have tea or coffee' is used in the exclusive sense."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The connective 'or' in the statement 'To enter, you must have a passport or a visa' is inclusive."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A statement of the form $p \to q$ is vacuously true if the antecedent $p$ is false."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The double negation of a statement, denoted by $\sim(\sim p)$, is logically equivalent to the original statement $p$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distributive laws state that $p \wedge (q \vee r)$ is equivalent to $(p \wedge q) \vee (p \wedge r)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The distributive laws state that $p \vee (q \wedge r)$ is equivalent to $(p \vee q) \wedge (p \vee r)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Statistics deals with the collection, presentation, analysis, and interpretation of numerical data."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Measures of central tendency, like mean, median, and mode, summarize data with a single representative value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Measures of dispersion quantify the spread, scatter, or variability of data observations around a central value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The range of a dataset is the difference between the maximum value and the minimum value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Mean deviation is the arithmetic mean of the absolute deviations of observations from a central value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Mean deviation can be calculated either about the mean or about the median of the dataset."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The mean deviation about the median is always less than or equal to the mean deviation about any other value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For ungrouped data, mean deviation about mean is the sum of absolute deviations divided by the number of observations."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For discrete frequency distribution, mean deviation about mean is the sum of products of frequencies and absolute deviations divided by total frequency."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Variance is the arithmetic mean of the squared deviations of observations from their arithmetic mean."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Standard deviation is defined as the positive square root of the variance of the dataset."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Standard deviation is expressed in the same units as the original observations, unlike the variance."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The variance of a set of $n$ observations $x_1, x_2, \dots, x_n$ is denoted by $\sigma^2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The standard deviation of a dataset is denoted by the lowercase Greek letter sigma."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The formula for variance of ungrouped data is the sum of $(x_i - \bar{x})^2$ divided by $n$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An alternative formula for variance of ungrouped data is the mean of squares minus the square of the mean."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a constant $k$ is added to each observation, the mean increases by $k$ but the variance remains unchanged."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If a constant $k$ is subtracted from each observation, the variance and standard deviation remain completely unchanged."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If each observation is multiplied by a constant $k$, the variance is multiplied by $k^2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If each observation is multiplied by a constant $k$, the standard deviation is multiplied by the absolute value of $k$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If each observation is divided by a non-zero constant $k$, the variance is divided by $k^2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The step deviation method simplifies variance calculation for grouped data by shifting the origin and scaling the scale."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Coefficient of variation is defined as the ratio of standard deviation to the mean, expressed as a percentage."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The formula for coefficient of variation is standard deviation divided by mean, multiplied by one hundred."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Coefficient of variation is a dimensionless quantity used to compare the variability of two or more datasets."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A distribution with a smaller coefficient of variation is more consistent or stable than one with a larger coefficient."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A distribution with a larger coefficient of variation is more variable, dispersed, or less consistent."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For two distributions with equal means, the one with the larger standard deviation is more variable."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For two distributions with equal means, the one with the smaller standard deviation is more consistent."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of deviations of a set of observations from their arithmetic mean is always equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sum of squared deviations of a set of observations is minimum when taken about their arithmetic mean."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For a continuous frequency distribution, the class mark of each interval is used as the representative value $x_i$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The variance of the first $n$ natural numbers is equal to $(n^2 - 1)$ divided by twelve."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The standard deviation of the first $n$ natural numbers is the square root of $(n^2 - 1)/12$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The mean of the first $n$ natural numbers is equal to $(n + 1)$ divided by two."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The mean deviation of a dataset is less sensitive to extreme values than the standard deviation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Variance and standard deviation are always non-negative quantities, regardless of the values of the observations."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If all observations in a dataset are identical, both the variance and standard deviation are equal to zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The range is the simplest measure of dispersion but is highly sensitive to extreme outliers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Mean deviation about median is preferred when the dataset contains extreme values or outliers."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The standard deviation is widely preferred in statistical inference because of its mathematically tractable properties."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Combined mean of two groups of sizes $n_1$ and $n_2$ is $(n_1 \bar{x}_1 + n_2 \bar{x}_2) / (n_1 + n_2)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Combined variance of two groups requires the individual sizes, means, and variances of both groups."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For a symmetric distribution, the mean, median, and mode are all equal to each other."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Standard deviation can be calculated using the formula $h$ times the square root of the scaled variance."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The mean of a grouped data is calculated using the formula sum of $f_i x_i$ divided by total frequency."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The variance of a discrete probability distribution is the sum of $p_i(x_i - \mu)^2$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The mean deviation about mean is always less than or equal to the standard deviation."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Adding a constant to all data values does not shift the standard deviation or variance."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Multiplying all data values by a negative constant scales the standard deviation by its absolute value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An outlier is an observation that lies an abnormal distance from other values in a random sample."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A frequency polygon is a graphical representation of the distribution of a dataset using line segments."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A histogram is a bar graph representing the frequency distribution of a continuous dataset."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Cumulative frequency curves, also known as ogives, are used to estimate the median of a dataset graphically."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The median divides a sorted dataset into two equal parts, with fifty percent of observations below it."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A random experiment is an experiment whose outcomes cannot be predicted with certainty in advance."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sample space of a random experiment is the set of all possible outcomes of that experiment."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An element of the sample space is called a sample point or an elementary outcome."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An event is a subset of the sample space of a random experiment."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An event containing only one sample point is called a simple or elementary event."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A compound event is an event that contains more than one sample point of the sample space."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sure event is the sample space itself, which is certain to occur in every trial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The impossible event is the empty set, which contains no outcomes and cannot occur."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two events $A$ and $B$ are mutually exclusive if they cannot occur simultaneously."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Mutually exclusive events have an intersection equal to the empty set, meaning their intersection probability is zero."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Events $A_1, A_2, \dots, A_n$ are exhaustive if their union is equal to the entire sample space."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Equally likely events are events that have the same theoretical chance of occurring."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of an event $A$ is a real number between zero and one, inclusive."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of the sure event is equal to one, representing absolute certainty."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of the impossible event is equal to zero, representing absolute impossibility."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For any event $A$, the probability of the complement event $A'$ is one minus $P(A)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The addition theorem states that the probability of $A$ union $B$ is $P(A)+P(B)-P(A \cap B)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For mutually exclusive events $A$ and $B$, the probability of $A$ union $B$ is $P(A)+P(B)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of occurrence of event $A$ but not $B$ is equal to $P(A) - P(A \cap B)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The classical definition of probability is the ratio of favorable outcomes to total possible outcomes in a finite sample space."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The axiomatic approach to probability defines probability using a set of three fundamental axioms."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $A$ is a subset of $B$, then the probability of $A$ is less than or equal to $P(B)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of the union of any finite number of mutually exclusive events is the sum of their individual probabilities."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The odds in favor of an event $A$ are given by the ratio of $P(A)$ to $P(A')$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The odds against an event $A$ are given by the ratio of $P(A')$ to $P(A)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the odds in favor of an event are $a$ to $b$, the probability is $a$ divided by $(a+b)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If the odds against an event are $a$ to $b$, the probability is $b$ divided by $(a+b)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "De Morgan's laws in probability state that the complement of $A$ union $B$ is $A'$ intersection $B'$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "De Morgan's laws in probability state that the complement of $A$ intersection $B$ is $A'$ union $B'$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of occurrence of at least one of the events $A$ or $B$ is $P(A \cup B)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of occurrence of both events $A$ and $B$ simultaneously is given by $P(A \cap B)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of occurrence of exactly one of the events $A$ or $B$ is $P(A)+P(B)-2P(A\cap B)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $S$ is the sample space, the sum of probabilities of all elementary events is equal to one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of any outcome in a sample space is always non-negative under the axiomatic approach."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "An event $A$ is said to occur if the outcome of the experiment is a member of the set $A$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The intersection of events $A$ and $B$ represents the event where both $A$ and $B$ occur."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The union of events $A$ and $B$ represents the event where at least one of them occurs."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The complement of event $A$ represents the event that $A$ does not occur, denoted by $A'$ or $A^c$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Events $A$ and $B$ are independent if the occurrence of one does not affect the probability of the other."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For independent events $A$ and $B$, the probability of their intersection is the product of their individual probabilities."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Conditional probability is the probability of an event occurring given that another event has already occurred."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The conditional probability of $A$ given $B$ is denoted by $P(A|B)$ and equals $P(A\cap B)/P(B)$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Multiplication theorem of probability states that $P(A \cap B)$ equals $P(A)$ times $P(B|A)$ for dependent events."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Total probability theorem expresses the probability of an event in terms of several mutually exclusive and exhaustive conditional events."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Bayes' Theorem calculates the posterior probability of an event based on prior knowledge of conditions related to the event."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A random variable is a real-valued function defined on the sample space of a random experiment."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A discrete random variable takes only countably finite or countably infinite number of values."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A continuous random variable can take any real value within a specified interval or range."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability distribution of a random variable describes the probabilities associated with each of its possible values."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The mean or expected value of a random variable is the sum of products of values and their probabilities."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The variance of a random variable measures the spread of its distribution around its expected value."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Bernoulli trials are independent random trials with exactly two possible outcomes, usually called success and failure."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "A binomial distribution model describes the number of successes in a fixed number of independent Bernoulli trials."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability mass function of a binomial distribution is given by $nCr$ times $p^r$ times $q^{n-r}$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The mean of a binomial distribution with parameters $n$ and $p$ is equal to $n$ times $p$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The variance of a binomial distribution with parameters $n$ and $p$ is equal to $n p q$."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "For any binomial distribution, the variance is always strictly less than its mean."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "In a probability distribution, the sum of all individual probabilities must equal exactly one."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "Two events are dependent if the probability of one is affected by the occurrence of the other."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sample space of tossing three coins simultaneously contains exactly eight distinct outcomes."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The sample space of rolling two fair six-sided dice contains exactly thirty-six distinct outcomes."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of rolling a sum of seven with two fair dice is equal to one-sixth."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $P(A) = 0$, the event $A$ is almost surely not going to occur in any given trial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "If $P(A) = 1$, the event $A$ is almost surely going to occur in any given trial."
  } as ScienceFact,
  {
    category: "Mathematics",
    text: "The probability of drawing an ace from a standard deck of fifty-two cards is one-thirteenth."
  } as ScienceFact,
];
