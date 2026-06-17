# Detection Logic

The alert decision engine uses filtered distance and vehicle speed.

## Distance Zones

- Safe: distance greater than 150 cm
- Caution: distance between 80 cm and 150 cm
- Danger: distance between 40 cm and 80 cm
- Critical: distance below 40 cm

## Time To Collision

TTC is approximated from the distance and vehicle speed:

```text
TTC = distance_meters / speed_meters_per_second
```

When speed is near zero, TTC is shown as infinity.
