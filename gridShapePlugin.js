Draw.loadPlugin(function(ui) {
  // Register custom shape
  function GridShape(bounds, fill, stroke, strokewidth) {
    mxShape.call(this);
    this.bounds = bounds;
    this.fill = fill;
    this.stroke = stroke;
    this.strokewidth = strokewidth != null ? strokewidth : 1;
  }

  mxUtils.extend(GridShape, mxShape);

  GridShape.prototype.paintVertexShape = function(c, x, y, w, h) {
    const style = this.style || {};
    const rows = parseInt(mxUtils.getValue(style, 'gridRows', 2));
    const cols = parseInt(mxUtils.getValue(style, 'gridCols', 2));

    c.begin();
    c.rect(x, y, w, h);
    c.fillAndStroke();

    // draw grid lines
    c.setStrokeColor(this.stroke);
    c.setStrokeWidth(this.strokewidth);

    // vertical lines
    for (let i = 1; i < cols; i++) {
      const xPos = x + (i * w) / cols;
      c.begin();
      c.moveTo(xPos, y);
      c.lineTo(xPos, y + h);
      c.stroke();
    }

    // horizontal lines
    for (let j = 1; j < rows; j++) {
      const yPos = y + (j * h) / rows;
      c.begin();
      c.moveTo(x, yPos);
      c.lineTo(x + w, yPos);
      c.stroke();
    }
  };

  mxCellRenderer.registerShape('gridShape', GridShape);

  // Add style defaults
  mxStylesheet.prototype.styles['gridShape'] = {
    shape: 'gridShape',
    fillColor: '#ffffff',
    strokeColor: '#000000',
    gridRows: 3,
    gridCols: 3
  };

  // Add to sidebar
  const sidebar = ui.sidebar;
  if (sidebar) {
    sidebar.addPalette('customShapes', 'Custom Shapes', true, function(content) {
      const cell = new mxCell(
        '',
        new mxGeometry(0, 0, 120, 80),
        'shape=gridShape;gridRows=3;gridCols=3;fillColor=#ffffff;strokeColor=#000000;'
      );
      cell.vertex = true;
      sidebar.createVertexTemplateFromCells([cell], 120, 80, 'Grid Shape');
      content.appendChild(
        sidebar.createVertexTemplateFromCells([cell], 120, 80, 'Grid Shape')
      );
    });
  }
});