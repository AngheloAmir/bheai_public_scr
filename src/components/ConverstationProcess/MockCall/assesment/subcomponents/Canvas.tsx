import { useEffect, useRef, useState } from "react";

export interface ShapeCanvas {
    shape: 'square' | 'circle' | 'triangle' | 'pentagon' | 'octagon'; 
    size:   number;
    color:  'red' | 'orange' | 'green' | 'blue' | 'violet' | 'black' | 'brown' | 'pink' | 'teal';
    speed:  number;
}

interface Props {
    shapes: Array<ShapeCanvas>;
}

interface CanvasShapeProps {
    id:   number;
    x:    number;
    y:    number;
    dx:   number;
    dy:   number;
    type: 'square' | 'circle' | 'triangle' | 'pentagon' | 'octagon'; 
    size:  number;
    color: 'red' | 'orange' | 'green' | 'blue' | 'violet' | 'black' | 'brown' | 'pink' | 'teal';
}

const drawPolygon = (ctx :any, x :number, y :number, radius :number, sides :number) => {
    if (sides < 3) return;
    const angle = (2 * Math.PI) / sides;
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const xOffset = x + radius * Math.cos(i * angle);
      const yOffset = y + radius * Math.sin(i * angle);
      if (i === 0) {
        ctx.moveTo(xOffset, yOffset);
      } else {
        ctx.lineTo(xOffset, yOffset);
      }
    }
    ctx.closePath();
    ctx.fill();
};

export default function Canvas( props :Props) {
    const canvasRef           = useRef<any>(null);
    const [shapes, setShapes] = useState<CanvasShapeProps[]>([]);

    useEffect(() => {
        const initialShapes :any = [];
        for (let i = 0; i < props.shapes.length; i++) {
            let xpos = Math.random() * canvasRef.current.width;
            let ypos = Math.random() * canvasRef.current.height;

        //make sure they dont start at the wall
            const size = props.shapes[i].size;
            if((xpos + size)  > canvasRef.current.width)  xpos = canvasRef.current.width - size;
            else if((xpos - size)  < 0)                   xpos = size;
            if((ypos + size)  > canvasRef.current.height) ypos = canvasRef.current.height - size;
            else if((ypos - size)  < 0)                   ypos = size;

        //add the shape then
            initialShapes.push({
                id:   i,
                x:    xpos,
                y:    ypos,
                dx:   (Math.random() - 0.8) * props.shapes[i].speed,
                dy:   (Math.random() - 0.8) * props.shapes[i].speed,
                type:  props.shapes[i].shape, 
                size:  props.shapes[i].size,
                color: props.shapes[i].color,
            });
        }
        setShapes(initialShapes);
    }, [props.shapes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');

    const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        shapes.forEach((shape :CanvasShapeProps) => {
            ctx.fillStyle = shape.color;

            switch (shape.type) {
            case 'circle':
                ctx.beginPath();
                ctx.arc(shape.x, shape.y, shape.size / 2, 0, Math.PI * 2);
                ctx.fill();
                break;
            case 'square':
                ctx.beginPath();
                ctx.rect(shape.x - shape.size / 2, shape.y - shape.size / 2, shape.size, shape.size);
                ctx.fill();
                break;
            case 'triangle':
                drawPolygon(ctx, shape.x, shape.y, shape.size / 2, 3);
                break;
            case 'pentagon':
                drawPolygon(ctx, shape.x, shape.y, shape.size / 2, 5);
                break;
            case 'octagon':
                drawPolygon(ctx, shape.x, shape.y, shape.size / 2, 8);
                break;
            default:
                break;
            }
        });
    };

    const update = () => {
      setShapes((shapes :any) => shapes.map((shape :any) => {
        let { x, y, dx, dy, size } = shape;

        x += dx;
        y += dy;

        if (x + size / 2 > canvas.width || x - size / 2 < 0) {
          dx = -dx;
        }
        if (y + size / 2 > canvas.height || y - size / 2 < 0) {
          dy = -dy;
        }

        return { ...shape, x, y, dx, dy };
      }));
    };

    const loop = () => {
        setTimeout(() => {
            draw();
            update();
        }, 1000 / 60)
    };

    loop();
  }, [shapes]);

    return (
        <canvas ref={canvasRef} 
            className="w-11/12 mx-auto mt-1 h-[280px]"
            style={{border: '2px solid black', borderRadius: '8px', backgroundColor: 'white'}}
        />
    )
}