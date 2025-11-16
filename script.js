const uploadInput = document.getElementById('uploadInput');
const canvas = document.getElementById('imageCanvas');
const ctx = canvas.getContext('2d');

const grayscaleBtn = document.getElementById('grayscaleBtn');
const boxBlurBtn = document.getElementById('boxBlurBtn');
const gaussianBlurBtn = document.getElementById('gaussianBlurBtn');
const sobelBtn = document.getElementById('sobelBtn');
const laplacianBtn = document.getElementById('laplacianBtn');

const thresholdBtn = document.getElementById('thresholdBtn');

const redRemoveBtn = document.getElementById('redRemoveBtn');
const greenRemoveBtn = document.getElementById('greenRemoveBtn');
const blueRemoveBtn = document.getElementById('blueRemoveBtn');

const redAddBtn = document.getElementById('redAddBtn');
const greenAddBtn = document.getElementById('greenAddBtn');
const blueAddBtn = document.getElementById('blueAddBtn');

const ostrenjeBtn = document.getElementById('ostrenjeBtn');
const neOstrenjeBtn = document.getElementById('neOstrenjeBtn');

uploadInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        loadImageAndProcessGraph(file);
    }
});

function loadImageAndProcessGraph(file) {
    const img = new Image();
    img.onload = function() {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        generateRGBGraph(ctx, canvas.width, canvas.height);
    };
    img.src = URL.createObjectURL(file);
}

grayscaleBtn.addEventListener('click', function() {
    grayscaleFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
boxBlurBtn.addEventListener('click', function() {
    boxBlurFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
gaussianBlurBtn.addEventListener('click', function() {
    gaussianBlurFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
sobelBtn.addEventListener('click', function() {
    sobelFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
laplacianBtn.addEventListener('click', function() {
    laplacianFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
thresholdBtn.addEventListener('click', function() {
    thresholdFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
redRemoveBtn.addEventListener('click', function() {
    redRemoveFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
greenRemoveBtn.addEventListener('click', function() {
    greenRemoveFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
blueRemoveBtn.addEventListener('click', function() {
    blueRemoveFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
redAddBtn.addEventListener('click', function() {
    redAddFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
greenAddBtn.addEventListener('click', function() {
    greenAddFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
blueAddBtn.addEventListener('click', function() {
    blueAddFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
ostrenjeBtn.addEventListener('click', function() {
    ostrenjeFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});
neOstrenjeBtn.addEventListener('click', function() {
    neOstrenjeFilter(ctx, canvas.width, canvas.height);
    generateRGBGraph(ctx, canvas.width, canvas.height);
});

function applyKernelFilter(ctx, width, height, kernel, divisor = 1) {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    const tempImageData = new ImageData(width, height);
    const tempData = tempImageData.data;

    const kernelSize = kernel.length;
    const halfKernelSize = Math.floor(kernelSize / 2);

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            let r = 0, g = 0, b = 0;

            for (let ky = -halfKernelSize; ky <= halfKernelSize; ky++) {
                for (let kx = -halfKernelSize; kx <= halfKernelSize; kx++) {
                    const px = Math.min(Math.max(x + kx, 0), width - 1);
                    const py = Math.min(Math.max(y + ky, 0), height - 1);
                    const pixelOffset = (py * width + px) * 4;
                    const kernelValue = kernel[ky + halfKernelSize][kx + halfKernelSize];

                    r += data[pixelOffset] * kernelValue;
                    g += data[pixelOffset + 1] * kernelValue;
                    b += data[pixelOffset + 2] * kernelValue;
                }
            }

            const baseOffset = (y * width + x) * 4;
            tempData[baseOffset] = Math.min(Math.max((r / divisor), 0), 255);
            tempData[baseOffset + 1] = Math.min(Math.max((g / divisor), 0), 255);
            tempData[baseOffset + 2] = Math.min(Math.max((b / divisor), 0), 255);
            tempData[baseOffset + 3] = data[baseOffset + 3];
        }
    }

    ctx.putImageData(tempImageData, 0, 0);
}

function deleteChannel(ctx, width, height, channelIndex) {
    let imageData = ctx.getImageData(0, 0, width, height);
    let data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
        data[i + channelIndex] = 0;
    }

    ctx.putImageData(imageData, 0, 0);
}

function addChannelValue(ctx, width, height, channelIndex, value) {
    let imageData = ctx.getImageData(0, 0, width, height);
    let data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
        data[i + channelIndex] = Math.min(data[i + channelIndex] + value, 255);
    }

    ctx.putImageData(imageData, 0, 0);
}

function grayscaleFilter(ctx, width, height) {
    let imageData = ctx.getImageData(0, 0, width, height);
    let data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
        let avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
        data[i] = avg;
        data[i + 1] = avg;
        data[i + 2] = avg;
    }

    ctx.putImageData(imageData, 0, 0);
}

function thresholdFilter(ctx, width, height) {
    const thresholdSlider = document.getElementById('thresholdSlider');
    const thresholdValue = parseInt(thresholdSlider.value);

    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    
    for (let i = 0; i < data.length; i += 4) {
        const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
        
        const color = avg > thresholdValue ? 255 : 0;
        data[i] = color;
        data[i + 1] = color;
        data[i + 2] = color;
    }
    
    ctx.putImageData(imageData, 0, 0);
}

function boxBlurFilter(ctx, width, height) {
    const kernel = [
        [1, 1, 1],
        [1, 1, 1],
        [1, 1, 1]
    ];
    const divisor = 9;
    applyKernelFilter(ctx, width, height, kernel, divisor);
}

function gaussianBlurFilter(ctx, width, height) {
    const kernel = [
        [1, 2, 1],
        [2, 4, 2],
        [1, 2, 1]
    ];
    const divisor = 16;
    applyKernelFilter(ctx, width, height, kernel, divisor);
}

function sobelFilter(ctx, width, height) {
    const kernelX = [
        [-1, 0, 1],
        [-2, 0, 2],
        [-1, 0, 1]
    ];
    const kernelY = [
        [-1, -2, -1],
        [0, 0, 0],
        [1, 2, 1]
    ];
    applyKernelFilter(ctx, width, height, kernelX);
    applyKernelFilter(ctx, width, height, kernelY);
}

function laplacianFilter(ctx, width, height) {
    const kernel = [
        [0, 1, 0],
        [1, -4, 1],
        [0, 1, 0]
    ];
    applyKernelFilter(ctx, width, height, kernel);
}

function redRemoveFilter(ctx, width, height) {
    deleteChannel(ctx, width, height, 0);
}

function greenRemoveFilter(ctx, width, height) {
    deleteChannel(ctx, width, height, 1);
}

function blueRemoveFilter(ctx, width, height) {
    deleteChannel(ctx, width, height, 2);
}

function redAddFilter(ctx, width, height) {
    const redSlider = document.getElementById('redSlider');
    const redValue = parseInt(redSlider.value);
    addChannelValue(ctx, width, height, 0, redValue);
}

function greenAddFilter(ctx, width, height) {
    const greenSlider = document.getElementById('greenSlider');
    const greenValue = parseInt(greenSlider.value);
    addChannelValue(ctx, width, height, 1, greenValue);
}

function blueAddFilter(ctx, width, height) {
    const blueSlider = document.getElementById('blueSlider');
    const blueValue = parseInt(blueSlider.value);
    addChannelValue(ctx, width, height, 2, blueValue);
}

function ostrenjeFilter(ctx, width, height) {
    const kernel = [
        [0, -1, 0],
        [-1, 5, -1],
        [0, -1, 0]
    ];
    applyKernelFilter(ctx, width, height, kernel);
} 

function neOstrenjeFilter(ctx, width, height, amount = 0.5) {

    gaussianBlurFilter(ctx, width, height);

    const blurredImageData = ctx.getImageData(0, 0, width, height);
    const blurredData = blurredImageData.data;

    const originalImageData = ctx.getImageData(0, 0, width, height);
    const originalData = originalImageData.data;

    for (let i = 0; i < originalData.length; i += 4) {
        let maskR = (originalData[i] - blurredData[i]) * amount;
        let maskG = (originalData[i + 1] - blurredData[i + 1]) * amount;
        let maskB = (originalData[i + 2] - blurredData[i + 2]) * amount;

        originalData[i] += maskR;
        originalData[i + 1] += maskG;
        originalData[i + 2] += maskB;

        originalData[i] = Math.min(Math.max(originalData[i], 0), 255);
        originalData[i + 1] = Math.min(Math.max(originalData[i + 1], 0), 255);
        originalData[i + 2] = Math.min(Math.max(originalData[i + 2], 0), 255);
    }

    ctx.putImageData(originalImageData, 0, 0);
}

let rgbGraph = null;

function generateRGBGraph(ctx, width, height) {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    let rValues = new Array(5).fill(0);
    let gValues = new Array(5).fill(0);
    let bValues = new Array(5).fill(0);

    function getIndex(value) {
        if (value <= 50) return 0;
        if (value <= 100) return 1;
        if (value <= 150) return 2;
        if (value <= 200) return 3;
        return 4;
    }

    for (let i = 0; i < data.length; i += 4) {
        rValues[getIndex(data[i])]++;
        gValues[getIndex(data[i + 1])]++;
        bValues[getIndex(data[i + 2])]++;
    }

    if (rgbGraph) {
        rgbGraph.destroy();
    }

    const ctxGraph = document.getElementById('graphCanvas').getContext('2d');
    rgbGraph = new Chart(ctxGraph, {
        type: 'bar',
        data: {
            labels: ['0-50', '50-100', '100-150', '150-200', '200-255'],
            datasets: [{
                label: 'Red',
                backgroundColor: 'rgba(255, 0, 0, 0.5)',
                borderColor: 'rgb(255, 0, 0)',
                data: rValues,
            }, {
                label: 'Green',
                backgroundColor: 'rgba(0, 255, 0, 0.5)',
                borderColor: 'rgb(0, 255, 0)',
                data: gValues,
            }, {
                label: 'Blue',
                backgroundColor: 'rgba(0, 0, 255, 0.5)',
                borderColor: 'rgb(0, 0, 255)',
                data: bValues,
            }]
        },
        options: {
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Color Intensity Range'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Frequency'
                    },
                    beginAtZero: true
                }
            }
        }
    });
}