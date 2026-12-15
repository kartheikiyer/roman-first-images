# Roman's view of the sky

A quick website developed during the [Roman Rally](https://roman-science-collaboration.github.io/roman-rally/) comparing the Nancy Grace Roman Space Telescope's first images with older views of the same sky. Frontend build with Claude's help after downloading/aligning images. The total size is about 30 MB, might add higher-res images in the future.

## Shareable links

The address bar follows what's on screen, as `#target-view-telescope-slider`. For example, `#fornax-n1317-hubble-35` opens NGC 1317 against Hubble with the slider at 35%. Older links such as `#carina-cliffs` still work. The "Copy link to this view" button copies the current address.

Target keys: `carina`, `lmc`, `fornax`, `abell`, `gc`, `orion`.

## Editing content

Text about each field, view and telescope lives in `data.js`. The intro, the "Reading these images" notes and the method notes are written directly in `index.html`.
