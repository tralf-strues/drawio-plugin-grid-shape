A simple draw.io plugin adding a *gridShape*, which is basically a rectangle subdivided into NxM rectangular cells.

![test](test.svg)

In the `test.drawio` you can look at an example of using this plugin. The diagram has three overlapping grids of sizes 36x20 (gray), 9x5 (orange) and 3x2 (blue), as well as one ordinary orange rectangle, highlighting one of the cells.

## Enable the plugin
Unfortunately, it works **only on the desktop version** of draw.io and not in the web version (maybe it's possible, but I couldn't enable custom plugins in the web version).

1. To enable external (custom) plugins the application should be started with `--enable-plugins` option. E.g. on MacOS this will be
```sh
open -a draw.io.app --args --enable-plugins
```
2. Then go to **Extras** > **Plugins...** > **Add** > **External Plugins: Select File...** and select `gridShapePlugin.js` file
3. Restart the application (again with option `--enable-plugins` from step 1)

## How to use
1. Add a rectangle shape to canvas and select it
2. In the **Style** section (by default it's in the right side panel) select **Edit** > **Edit Style...**. Modify the style from
    ```txt
    rounded=0;whiteSpace=wrap;html=1;
    ```
    to
    ```txt
    shape=gridShape;gridRows=2;gridCols=3;rounded=0;whiteSpace=wrap;html=1;
    ```
    setting the desired number of rows and columns.
