class HandDrawingApp {
    constructor() {
        this.video = document.getElementById('video');
        this.drawingCanvas = document.getElementById('drawingCanvas');
        this.templateCanvas = document.getElementById('templateCanvas');
        this.handIndicator = document.getElementById('handIndicator');
        this.handDot = document.querySelector('.hand-dot');

        this.brushSizeInput = document.getElementById('brushSize');
        this.brushSizeValue = document.getElementById('brushSizeValue');
        this.drawingModeSelect = document.getElementById('drawingMode');
        this.templateSelect = document.getElementById('templateSelect');
        this.clearCanvasBtn = document.getElementById('clearCanvas');
        this.downloadCanvasBtn = document.getElementById('downloadCanvas');
        this.handStatus = document.getElementById('handStatus');
        this.drawingStatus = document.getElementById('drawingStatus');

        this.isDrawing = false;
        this.currentColor = '#FF0000';
        this.brushSize = 5;
        this.drawingMode = 'brush';
        this.currentTemplate = '';
        this.lastPoint = null;

        this.hands = null;
        this.camera = null;
        this.handDetected = false;
        this.handPosition = { x: 0, y: 0 };

        this.init();
    }

    async init() {
        this.setupCanvas();
        this.setupControls();
        this.setupHandTracking();
        this.setupColorPalette();
    }

    setupCanvas() {
        this.drawingCanvas.width = window.innerWidth;
        this.drawingCanvas.height = window.innerHeight - 70;
        this.templateCanvas.width = window.innerWidth;
        this.templateCanvas.height = window.innerHeight - 70;

        this.ctx = this.drawingCanvas.getContext('2d');
        this.templateCtx = this.templateCanvas.getContext('2d');

        this.ctx.clearRect(0, 0, this.drawingCanvas.width, this.drawingCanvas.height);
        this.templateCtx.clearRect(0, 0, this.templateCanvas.width, this.templateCanvas.height);
    }

    setupControls() {
        this.brushSizeInput.addEventListener('input', (e) => {
            this.brushSize = parseInt(e.target.value);
            this.brushSizeValue.textContent = this.brushSize;
        });

        this.drawingModeSelect.addEventListener('change', (e) => {
            this.drawingMode = e.target.value;
        });

        this.templateSelect.addEventListener('change', (e) => {
            this.currentTemplate = e.target.value;
            this.drawTemplate();
        });

        this.clearCanvasBtn.addEventListener('click', () => {
            this.ctx.clearRect(0, 0, this.drawingCanvas.width, this.drawingCanvas.height);
            this.templateCtx.clearRect(0, 0, this.templateCanvas.width, this.templateCanvas.height);
            if (this.currentTemplate) {
                this.drawTemplate();
            }
        });

        this.downloadCanvasBtn.addEventListener('click', () => {
            const tempCanvas = document.createElement('canvas');
            const tempCtx = tempCanvas.getContext('2d');
            tempCanvas.width = this.drawingCanvas.width;
            tempCanvas.height = this.drawingCanvas.height;

            tempCtx.drawImage(this.video, 0, 0, tempCanvas.width, tempCanvas.height);
            tempCtx.drawImage(this.templateCanvas, 0, 0);
            tempCtx.drawImage(this.drawingCanvas, 0, 0);

            const link = document.createElement('a');
            link.download = 'hand-drawing.png';
            link.href = tempCanvas.toDataURL();
            link.click();
        });
    }

    setupColorPalette() {
        const colorOptions = document.querySelectorAll('.color-option');
        colorOptions.forEach(option => {
            option.addEventListener('click', () => {
                colorOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                this.currentColor = option.dataset.color;
            });
        });
        colorOptions[0].classList.add('active');
    }

    drawTemplate() {
        this.templateCtx.clearRect(0, 0, this.templateCanvas.width, this.templateCanvas.height);

        if (this.currentTemplate) {
            this.drawSimpleTemplate();
        }
    }

    drawSimpleTemplate() {
        const ctx = this.templateCtx;
        const centerX = this.templateCanvas.width / 2;
        const centerY = this.templateCanvas.height / 2;
        const size = (this.templateCanvas.height * 3) / 10; // 简笔画占据屏幕高度3/5

        ctx.strokeStyle = '#FFFFFF'; // 使用白色边框
        ctx.lineWidth = 5; // 增加边框粗细

        switch (this.currentTemplate) {
            case 'house':
                this.drawHouse(ctx, centerX, centerY, size);
                break;
            case 'tree':
                this.drawTree(ctx, centerX, centerY, size);
                break;
            case 'flower':
                this.drawFlower(ctx, centerX, centerY, size);
                break;
            case 'sun':
                this.drawSun(ctx, centerX, centerY, size);
                break;
            case 'moon':
                this.drawMoon(ctx, centerX, centerY, size);
                break;
            case 'star':
                this.drawStar(ctx, centerX, centerY, size);
                break;
            case 'heart':
                this.drawHeart(ctx, centerX, centerY, size);
                break;
            case 'cat':
                this.drawCat(ctx, centerX, centerY, size);
                break;
            case 'dog':
                this.drawDog(ctx, centerX, centerY, size);
                break;
            case 'bird':
                this.drawBird(ctx, centerX, centerY, size);
                break;
            case 'fish':
                this.drawFish(ctx, centerX, centerY, size);
                break;
            case 'butterfly':
                this.drawButterfly(ctx, centerX, centerY, size);
                break;
            case 'car':
                this.drawCar(ctx, centerX, centerY, size);
                break;
            case 'boat':
                this.drawBoat(ctx, centerX, centerY, size);
                break;
            case 'airplane':
                this.drawAirplane(ctx, centerX, centerY, size);
                break;
            case 'robot':
                this.drawRobot(ctx, centerX, centerY, size);
                break;
            case 'castle':
                this.drawCastle(ctx, centerX, centerY, size);
                break;
            case 'mountain':
                this.drawMountain(ctx, centerX, centerY, size);
                break;
            case 'cloud':
                this.drawCloud(ctx, centerX, centerY, size);
                break;
            case 'rainbow':
                this.drawRainbow(ctx, centerX, centerY, size);
                break;
            default:
                this.drawSimpleShape(ctx, centerX, centerY, size);
        }
    }

    drawHouse(ctx, centerX, centerY, size) {
        ctx.beginPath();
        ctx.rect(centerX - size, centerY - size / 2, size * 2, size);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(centerX - size, centerY - size / 2);
        ctx.lineTo(centerX, centerY - size);
        ctx.lineTo(centerX + size, centerY - size / 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.rect(centerX - size / 4, centerY, size / 2, size / 2);
        ctx.stroke();
    }

    drawTree(ctx, centerX, centerY, size) {
        ctx.beginPath();
        ctx.rect(centerX - size / 6, centerY + size / 3, size / 3, size);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX, centerY, size, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawFlower(ctx, centerX, centerY, size) {
        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI * 2) / 8;
            const x = centerX + Math.cos(angle) * size;
            const y = centerY + Math.sin(angle) * size;

            ctx.beginPath();
            ctx.arc(x, y, size / 2, 0, 2 * Math.PI);
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(centerX, centerY, size / 3, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawSun(ctx, centerX, centerY, size) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, size, 0, 2 * Math.PI);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI * 2) / 8;
            const x1 = centerX + Math.cos(angle) * size;
            const y1 = centerY + Math.sin(angle) * size;
            const x2 = centerX + Math.cos(angle) * (size + size / 2);
            const y2 = centerY + Math.sin(angle) * (size + size / 2);

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
    }

    drawHeart(ctx, centerX, centerY, size) {
        ctx.beginPath();
        ctx.moveTo(centerX, centerY + size / 2);
        ctx.bezierCurveTo(
            centerX, centerY - size / 2,
            centerX - size, centerY - size / 2,
            centerX - size, centerY + size / 2
        );
        ctx.bezierCurveTo(
            centerX - size, centerY + size,
            centerX, centerY + size,
            centerX, centerY + size / 2
        );
        ctx.bezierCurveTo(
            centerX, centerY + size,
            centerX + size, centerY + size,
            centerX + size, centerY + size / 2
        );
        ctx.bezierCurveTo(
            centerX + size, centerY - size / 2,
            centerX, centerY - size / 2,
            centerX, centerY + size / 2
        );
        ctx.stroke();
    }

    drawSimpleShape(ctx, centerX, centerY, size) {
        ctx.beginPath();
        ctx.rect(centerX - size, centerY - size, size * 2, size * 2);
        ctx.stroke();
    }

    drawMoon(ctx, centerX, centerY, size) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, size, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX - size / 3, centerY - size / 3, size / 2, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawStar(ctx, centerX, centerY, size) {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
            const x = centerX + Math.cos(angle) * size;
            const y = centerY + Math.sin(angle) * size;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.closePath();
        ctx.stroke();
    }

    drawCat(ctx, centerX, centerY, size) {
        // 猫头
        ctx.beginPath();
        ctx.arc(centerX, centerY, size, 0, 2 * Math.PI);
        ctx.stroke();

        // 猫耳朵
        ctx.beginPath();
        ctx.moveTo(centerX - size / 2, centerY - size);
        ctx.lineTo(centerX - size, centerY - size * 1.5);
        ctx.lineTo(centerX, centerY - size);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(centerX + size / 2, centerY - size);
        ctx.lineTo(centerX + size, centerY - size * 1.5);
        ctx.lineTo(centerX, centerY - size);
        ctx.stroke();

        // 眼睛
        ctx.beginPath();
        ctx.arc(centerX - size / 3, centerY - size / 4, size / 6, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX + size / 3, centerY - size / 4, size / 6, 0, 2 * Math.PI);
        ctx.stroke();

        // 鼻子
        ctx.beginPath();
        ctx.arc(centerX, centerY, size / 8, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawDog(ctx, centerX, centerY, size) {
        // 狗头
        ctx.beginPath();
        ctx.arc(centerX, centerY, size, 0, 2 * Math.PI);
        ctx.stroke();

        // 狗耳朵
        ctx.beginPath();
        ctx.arc(centerX - size / 2, centerY - size / 2, size / 3, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX + size / 2, centerY - size / 2, size / 3, 0, 2 * Math.PI);
        ctx.stroke();

        // 眼睛
        ctx.beginPath();
        ctx.arc(centerX - size / 3, centerY - size / 4, size / 6, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX + size / 3, centerY - size / 4, size / 6, 0, 2 * Math.PI);
        ctx.stroke();

        // 鼻子
        ctx.beginPath();
        ctx.arc(centerX, centerY, size / 8, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawBird(ctx, centerX, centerY, size) {
        // 鸟身体
        ctx.beginPath();
        ctx.arc(centerX, centerY, size / 2, 0, 2 * Math.PI);
        ctx.stroke();

        // 鸟头
        ctx.beginPath();
        ctx.arc(centerX + size / 2, centerY - size / 3, size / 3, 0, 2 * Math.PI);
        ctx.stroke();

        // 鸟嘴
        ctx.beginPath();
        ctx.moveTo(centerX + size, centerY - size / 3);
        ctx.lineTo(centerX + size * 1.2, centerY - size / 3);
        ctx.stroke();

        // 翅膀
        ctx.beginPath();
        ctx.arc(centerX - size / 3, centerY - size / 3, size / 4, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawFish(ctx, centerX, centerY, size) {
        // 鱼身体
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, size, size / 2, 0, 0, 2 * Math.PI);
        ctx.stroke();

        // 鱼尾
        ctx.beginPath();
        ctx.moveTo(centerX - size, centerY);
        ctx.lineTo(centerX - size * 1.3, centerY - size / 2);
        ctx.lineTo(centerX - size * 1.3, centerY + size / 2);
        ctx.closePath();
        ctx.stroke();

        // 鱼眼
        ctx.beginPath();
        ctx.arc(centerX + size / 3, centerY - size / 4, size / 6, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawButterfly(ctx, centerX, centerY, size) {
        // 蝴蝶身体
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - size);
        ctx.lineTo(centerX, centerY + size);
        ctx.stroke();

        // 左翅膀
        ctx.beginPath();
        ctx.ellipse(centerX - size / 2, centerY, size, size / 2, 0, 0, 2 * Math.PI);
        ctx.stroke();

        // 右翅膀
        ctx.beginPath();
        ctx.ellipse(centerX + size / 2, centerY, size, size / 2, 0, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawCar(ctx, centerX, centerY, size) {
        // 汽车主体
        ctx.beginPath();
        ctx.rect(centerX - size, centerY - size / 2, size * 2, size);
        ctx.stroke();

        // 车顶
        ctx.beginPath();
        ctx.rect(centerX - size / 2, centerY - size, size, size / 2);
        ctx.stroke();

        // 车轮
        ctx.beginPath();
        ctx.arc(centerX - size / 2, centerY + size / 2, size / 4, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX + size / 2, centerY + size / 2, size / 4, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawBoat(ctx, centerX, centerY, size) {
        // 船身
        ctx.beginPath();
        ctx.moveTo(centerX - size, centerY + size / 2);
        ctx.lineTo(centerX + size, centerY + size / 2);
        ctx.lineTo(centerX + size / 2, centerY - size / 2);
        ctx.lineTo(centerX - size / 2, centerY - size / 2);
        ctx.closePath();
        ctx.stroke();

        // 桅杆
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - size / 2);
        ctx.lineTo(centerX, centerY - size * 1.5);
        ctx.stroke();

        // 帆
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - size * 1.5);
        ctx.lineTo(centerX + size / 2, centerY - size);
        ctx.lineTo(centerX, centerY - size / 2);
        ctx.stroke();
    }

    drawAirplane(ctx, centerX, centerY, size) {
        // 飞机主体
        ctx.beginPath();
        ctx.moveTo(centerX - size, centerY);
        ctx.lineTo(centerX + size, centerY);
        ctx.stroke();

        // 机翼
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX - size / 2, centerY - size / 2);
        ctx.lineTo(centerX + size / 2, centerY - size / 2);
        ctx.closePath();
        ctx.stroke();

        // 尾翼
        ctx.beginPath();
        ctx.moveTo(centerX + size / 2, centerY);
        ctx.lineTo(centerX + size, centerY - size / 3);
        ctx.lineTo(centerX + size, centerY + size / 3);
        ctx.closePath();
        ctx.stroke();
    }

    drawRobot(ctx, centerX, centerY, size) {
        // 机器人头部
        ctx.beginPath();
        ctx.rect(centerX - size / 2, centerY - size, size, size);
        ctx.stroke();

        // 眼睛
        ctx.beginPath();
        ctx.rect(centerX - size / 3, centerY - size * 0.8, size / 6, size / 6);
        ctx.stroke();

        ctx.beginPath();
        ctx.rect(centerX + size / 6, centerY - size * 0.8, size / 6, size / 6);
        ctx.stroke();

        // 身体
        ctx.beginPath();
        ctx.rect(centerX - size / 2, centerY, size, size);
        ctx.stroke();

        // 手臂
        ctx.beginPath();
        ctx.rect(centerX - size, centerY, size / 4, size / 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.rect(centerX + size * 0.75, centerY, size / 4, size / 2);
        ctx.stroke();
    }

    drawCastle(ctx, centerX, centerY, size) {
        // 城堡主体
        ctx.beginPath();
        ctx.rect(centerX - size, centerY, size * 2, size);
        ctx.stroke();

        // 城堡塔楼
        ctx.beginPath();
        ctx.rect(centerX - size * 0.8, centerY - size, size / 2, size);
        ctx.stroke();

        ctx.beginPath();
        ctx.rect(centerX + size * 0.3, centerY - size, size / 2, size);
        ctx.stroke();

        // 城堡顶部
        ctx.beginPath();
        ctx.moveTo(centerX - size, centerY);
        ctx.lineTo(centerX - size, centerY - size / 4);
        ctx.lineTo(centerX - size / 2, centerY - size / 2);
        ctx.lineTo(centerX, centerY - size / 4);
        ctx.lineTo(centerX + size / 2, centerY - size / 2);
        ctx.lineTo(centerX + size, centerY - size / 4);
        ctx.lineTo(centerX + size, centerY);
        ctx.stroke();
    }

    drawMountain(ctx, centerX, centerY, size) {
        // 山峰
        ctx.beginPath();
        ctx.moveTo(centerX - size, centerY + size);
        ctx.lineTo(centerX - size / 2, centerY - size / 2);
        ctx.lineTo(centerX, centerY - size);
        ctx.lineTo(centerX + size / 2, centerY - size / 2);
        ctx.lineTo(centerX + size, centerY + size);
        ctx.stroke();
    }

    drawCloud(ctx, centerX, centerY, size) {
        // 云朵
        ctx.beginPath();
        ctx.arc(centerX - size / 2, centerY, size / 3, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX, centerY, size / 2, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX + size / 2, centerY, size / 3, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX - size / 4, centerY - size / 4, size / 4, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX + size / 4, centerY - size / 4, size / 4, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawRainbow(ctx, centerX, centerY, size) {
        // 彩虹
        ctx.beginPath();
        ctx.arc(centerX, centerY + size, size, 0, Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX, centerY + size, size * 0.8, 0, Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX, centerY + size, size * 0.6, 0, Math.PI);
        ctx.stroke();
    }

    async setupHandTracking() {
        try {
            this.hands = new Hands({
                locateFile: (file) => {
                    return `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/${file}`;
                }
            });

            this.hands.setOptions({
                maxNumHands: 1,
                modelComplexity: 1,
                minDetectionConfidence: 0.5,
                minTrackingConfidence: 0.5
            });

            this.hands.onResults((results) => this.onHandResults(results));

            this.camera = new Camera(this.video, {
                onFrame: async () => {
                    await this.hands.send({ image: this.video });
                },
                width: 1280,
                height: 720
            });

            await this.camera.start();

        } catch (error) {
            console.error('摄像头启动失败:', error);
            this.handStatus.textContent = '摄像头启动失败';
        }
    }

    onHandResults(results) {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const landmarks = results.multiHandLandmarks[0];
            this.handDetected = true;
            this.handStatus.textContent = '已检测到';

            const indexFinger = landmarks[8];
            // 由于摄像头画面已镜像，需要反转x坐标以保持绘画方向一致
            const x = (1 - indexFinger.x) * this.drawingCanvas.width;
            const y = indexFinger.y * this.drawingCanvas.height;

            this.handPosition = { x, y };

            this.handIndicator.style.display = 'block';
            this.handDot.style.left = x + 'px';
            this.handDot.style.top = y + 'px';

            this.detectDrawingGesture(landmarks);

        } else {
            this.handDetected = false;
            this.handStatus.textContent = '未检测到';
            this.handIndicator.style.display = 'none';
            this.drawingStatus.textContent = '未激活';
            this.isDrawing = false;
        }
    }

    detectDrawingGesture(landmarks) {
        const indexFinger = landmarks[8];
        const indexMiddle = landmarks[6];
        const indexBase = landmarks[5];

        const indexStraight = indexFinger.y < indexMiddle.y && indexMiddle.y < indexBase.y;

        const thumb = landmarks[4];
        const thumbBase = landmarks[3];

        if (indexStraight && thumb.y < thumbBase.y) {
            if (!this.isDrawing) {
                this.isDrawing = true;
                this.drawingStatus.textContent = '绘画中';
                this.lastPoint = null;
            }

            this.drawOnCanvas(this.handPosition.x, this.handPosition.y);

        } else {
            if (this.isDrawing) {
                this.isDrawing = false;
                this.drawingStatus.textContent = '未激活';
                this.lastPoint = null;
            }
        }
    }

    drawOnCanvas(x, y) {
        if (!this.lastPoint) {
            this.lastPoint = { x, y };
            return;
        }

        if (this.drawingMode === 'eraser') {
            this.ctx.globalCompositeOperation = 'destination-out';
            this.ctx.strokeStyle = 'rgba(0,0,0,1)';
        } else {
            this.ctx.globalCompositeOperation = 'source-over';
            this.ctx.strokeStyle = this.currentColor;
        }

        this.ctx.lineWidth = this.brushSize;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';

        this.ctx.beginPath();
        this.ctx.moveTo(this.lastPoint.x, this.lastPoint.y);
        this.ctx.lineTo(x, y);
        this.ctx.stroke();

        this.lastPoint = { x, y };
    }

    handleResize() {
        this.drawingCanvas.width = window.innerWidth;
        this.drawingCanvas.height = window.innerHeight - 70;
        this.templateCanvas.width = window.innerWidth;
        this.templateCanvas.height = window.innerHeight - 70;

        this.ctx = this.drawingCanvas.getContext('2d');
        this.templateCtx = this.templateCanvas.getContext('2d');

        if (this.currentTemplate) {
            this.drawTemplate();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new HandDrawingApp();

    window.addEventListener('resize', () => {
        app.handleResize();
    });
}); 