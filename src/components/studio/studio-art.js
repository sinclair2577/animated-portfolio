import * as THREE from "three";

function texture(width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"), width, height);
  const art = new THREE.CanvasTexture(canvas);
  art.colorSpace = THREE.SRGBColorSpace;
  return art;
}

function shape(ctx, x, y, width, height, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}

function lines(ctx, x, y, widths, color, gap = 15) {
  widths.forEach((width, index) =>
    shape(ctx, x, y + gap * index, width, 5, 2.5, color),
  );
}

export function monitorTexture() {
  return texture(768, 432, (ctx) => {
    // The display bezel, conversation rail, chat and artifact use separate surfaces.
    shape(ctx, 13, 12, 742, 38, 10, "#292e4b");
    shape(ctx, 23, 21, 19, 19, 5, "#7ce0d3");
    shape(ctx, 28, 26, 9, 9, 2, "#7471ad");
    ctx.font = "700 16px system-ui";
    ctx.fillStyle = "#f5edff";
    ctx.fillText("FUSION FLOW", 52, 37);
    [716, 729, 742].forEach((x, i) =>
      shape(ctx, x, 28, 6, 6, 3, i === 0 ? "#7ce0d3" : "#a29cce"),
    );

    shape(ctx, 13, 63, 126, 356, 11, "#272e49");
    shape(ctx, 24, 74, 104, 31, 7, "#3d4969");
    shape(ctx, 33, 85, 10, 10, 3, "#7ce0d3");
    lines(ctx, 50, 87, [52], "#b5cad8");
    for (let i = 0; i < 6; i++) {
      const y = 124 + i * 30;
      if (i === 0) shape(ctx, 21, y - 7, 109, 21, 5, "#44446b");
      shape(ctx, 31, y, 8, 8, 3, i === 0 ? "#aa9ae7" : "#637297");
      lines(ctx, 47, y + 2, [64 - (i % 3) * 11], "#a1acce");
    }
    lines(ctx, 26, 385, [72, 51], "#647b9a", 11);

    shape(ctx, 150, 63, 355, 356, 11, "#222b44");
    shape(ctx, 249, 78, 239, 59, 12, "#4d5080");
    lines(ctx, 266, 96, [182, 145], "#d8d1f1", 13);
    shape(ctx, 168, 151, 295, 63, 11, "#314761");
    lines(ctx, 182, 166, [247, 214, 166], "#b6d5de", 12);
    shape(ctx, 169, 224, 312, 87, 9, "#141c31");
    shape(ctx, 181, 235, 41, 10, 4, "#45577c");
    [0, 1, 2, 3].forEach((i) => {
      shape(
        ctx,
        185 + i * 9,
        252 + i * 12,
        [81, 116, 62, 90][i],
        5,
        2.5,
        i % 2 ? "#b09be5" : "#7ce0d3",
      );
      shape(
        ctx,
        296 + i * 7,
        252 + i * 12,
        [89, 68, 104, 52][i],
        5,
        2.5,
        "#6983b0",
      );
    });
    shape(ctx, 170, 322, 311, 41, 8, "#373b60");
    shape(ctx, 181, 332, 20, 20, 6, "#8c7bca");
    lines(ctx, 210, 335, [117, 81], "#cec3e8", 8);
    shape(ctx, 427, 331, 43, 22, 6, "#67b7a9");
    shape(ctx, 166, 379, 326, 28, 8, "#141d31");
    lines(ctx, 179, 391, [52], "#8293ac");
    shape(ctx, 469, 385, 16, 16, 5, "#7ce0d3");

    shape(ctx, 516, 63, 239, 356, 11, "#313b55");
    shape(ctx, 528, 77, 215, 26, 6, "#414b68");
    lines(ctx, 540, 88, [96], "#dcd6f4");
    shape(ctx, 529, 117, 213, 275, 7, "#202b44");
    shape(ctx, 542, 132, 74, 9, 4, "#9fded8");
    lines(ctx, 542, 151, [179, 164, 106], "#c4c7df", 13);
    shape(ctx, 542, 197, 185, 92, 7, "#344966");
    [29, 43, 34, 55, 53, 66].forEach((height, i) =>
      shape(
        ctx,
        554 + 28 * i,
        277 - height,
        15,
        height,
        3,
        i > 2 ? "#7ce0d3" : "#7898c6",
      ),
    );
    lines(ctx, 542, 308, [82], "#bca6e7");
    lines(ctx, 542, 326, [173, 151, 132, 89], "#c1c7df", 13);
  });
}

export function keyboardTexture() {
  return texture(400, 140, (ctx) => {
    for (let row = 0; row < 4; row++) {
      for (let column = 0; column < 12; column++) {
        if (row === 3 && column > 2 && column < 8) continue;
        shape(
          ctx,
          9 + column * 32,
          11 + row * 31,
          27,
          25,
          4,
          column === 0 || column === 11 ? "#b6b8dc" : "#f2e7d7",
        );
      }
    }
    shape(ctx, 104, 104, 153, 25, 4, "#f2e7d7");
  });
}

export function skyTexture(night) {
  return texture(384, 320, (ctx, width, height) => {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    const colors = night ? ["#22274c", "#5c587d"] : ["#8eb7e3", "#e0e6f5"];
    colors.forEach((color, index) => sky.addColorStop(index, color));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = night ? "#f1dfbe" : "#fff1d6";
    ctx.beginPath();
    ctx.arc(266, 75, night ? 18 : 26, 0, Math.PI * 2);
    ctx.fill();
    if (night) {
      ctx.fillStyle = "#34375b";
      ctx.beginPath();
      ctx.arc(273, 69, 15, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = night ? "#45476b" : "#bcc9e5";
    ctx.beginPath();
    ctx.moveTo(0, 256);
    ctx.bezierCurveTo(114, 232, 179, 275, 384, 225);
    ctx.lineTo(384, 320);
    ctx.lineTo(0, 320);
    ctx.fill();
  });
}

export function cloudTexture() {
  return texture(128, 48, (ctx) => {
    shape(ctx, 7, 27, 114, 17, 8, "#f6f3ff");
    shape(ctx, 27, 16, 66, 21, 10, "#f6f3ff");
    shape(ctx, 44, 7, 35, 27, 14, "#f6f3ff");
  });
}

export function wallArtTexture() {
  return texture(360, 300, (ctx, width, height) => {
    ctx.fillStyle = "#f2e5d9";
    ctx.fillRect(0, 0, width, height);
    const nodes = [
      [75, 150, 18, "#9294c6"],
      [149, 86, 20, "#d09275"],
      [153, 214, 15, "#79a796"],
      [229, 150, 24, "#777caa"],
      [290, 102, 15, "#a9a2d2"],
      [291, 212, 13, "#c29a70"],
    ];
    ctx.strokeStyle = "#a49cb5";
    ctx.lineWidth = 3;
    for (const [a, b] of [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [3, 5],
    ]) {
      ctx.beginPath();
      ctx.moveTo(nodes[a][0], nodes[a][1]);
      ctx.lineTo(nodes[b][0], nodes[b][1]);
      ctx.stroke();
    }
    nodes.forEach(([x, y, size, fill], i) =>
      shape(
        ctx,
        x - size,
        y - size,
        size * 2,
        size * 2,
        i % 2 ? 9 : size,
        fill,
      ),
    );
  });
}

export function softDiscTexture() {
  return texture(128, 128, (ctx) => {
    const gradient = ctx.createRadialGradient(64, 64, 3, 64, 64, 64);
    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.42, "#ffffffb5");
    gradient.addColorStop(0.76, "#ffffff37");
    gradient.addColorStop(1, "#ffffff00");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
  });
}
