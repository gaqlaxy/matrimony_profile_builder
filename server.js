// import express from 'express';
// import multer from 'multer';
// import { PDFDocument, rgb } from 'pdf-lib';
// import fs from 'fs';
// import cors from 'cors';

// const app = express();
// app.use(cors());
// app.use(express.urlencoded({ extended: true }));
// const upload = multer({ dest: 'uploads/' });

// const mmToPt = 2.834645669;
// const pageWidth = 595.28;
// const pageHeight = 841.89;

// const fontBytes = fs.readFileSync('NotoSansTamil-Regular.ttf');
// const tamilFont = await pdfDoc.embedFont(fontBytes);

// const color = req.body.gender === 'male' ? rgb(0., 0.3, 0) : rgb(0, 0., 0); // Brown for male, green for female


// const positions = {
//     registerNumber: { x: 28 * mmToPt, y: pageHeight - 48.5 * mmToPt },
//     introducedBy: { x: 83 * mmToPt, y: pageHeight - 48.5 * mmToPt },
//     inam: { x: 17 * mmToPt, y: pageHeight - 56.4 * mmToPt },
//     name: { x: 18 * mmToPt, y: pageHeight - 64 * mmToPt },
//     city: { x: 27 * mmToPt, y: pageHeight - 73.8 * mmToPt },
//     dob: { x: 30 * mmToPt, y: pageHeight - 84 * mmToPt },
//     time: { x: 84 * mmToPt, y: pageHeight - 84 * mmToPt },
//     star: { x: 28 * mmToPt, y: pageHeight - 94 * mmToPt },
//     raasiText: { x: 82 * mmToPt, y: pageHeight - 94 * mmToPt },
//     height: { x: 20 * mmToPt, y: pageHeight - 104 * mmToPt },
//     color: { x: 51 * mmToPt, y: pageHeight - 104 * mmToPt },
//     laknam: { x: 88 * mmToPt, y: pageHeight - 104 * mmToPt },
//     education: { x: 17 * mmToPt, y: pageHeight - 112 * mmToPt },
//     work: { x: 22 * mmToPt, y: pageHeight - 119.5 * mmToPt },
//     monthlyIncome: { x: 35 * mmToPt, y: pageHeight - 143 * mmToPt },
//     birthOrder: { x: 91 * mmToPt, y: pageHeight - 142.8 * mmToPt },
//     youngerBrother: { x: 25 * mmToPt, y: pageHeight - 152 * mmToPt },
//     youngerSister: { x: 51 * mmToPt, y: pageHeight - 152 * mmToPt },
//     elderBrother: { x: 74 * mmToPt, y: pageHeight - 152 * mmToPt },
//     elderSister: { x: 99 * mmToPt, y: pageHeight - 152 * mmToPt },
//     fatherName: { x: 32 * mmToPt, y: pageHeight - 160.8 * mmToPt },
//     fatherOccupation: { x: 35 * mmToPt, y: pageHeight - 168 * mmToPt },
//     motherName: { x: 28 * mmToPt, y: pageHeight - 176.3 * mmToPt },
//     motherOccupation: { x: 31 * mmToPt, y: pageHeight - 184.4 * mmToPt },
//     expectation: { x: 28 * mmToPt, y: pageHeight - 194 * mmToPt },
//     address: { x: 90 * mmToPt, y: pageHeight - 202.9 * mmToPt },
//     photo: { x: pageWidth - 0.4 * mmToPt - 102 * mmToPt, y: pageHeight - 55 * mmToPt, width: 102 * mmToPt, height: 147 * mmToPt }
// };

// const raasiBase = { x: 3 * mmToPt, y: pageHeight - 210 * mmToPt };
// const raasiCells = [
//     { x: 37 * mmToPt, y: 0 * mmToPt, w: 19 * mmToPt, h: 16 * mmToPt },
//     { x: 56.3 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
//     { x: 56.3 * mmToPt, y: 16 * mmToPt, w: 18 * mmToPt, h: 17 * mmToPt },
//     { x: 56.3 * mmToPt, y: 33 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
//     { x: 56.3 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
//     { x: 37.6 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
//     { x: 18.3 * mmToPt, y: 49 * mmToPt, w: 18.5 * mmToPt, h: 15.5 * mmToPt },
//     { x: 0 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
//     { x: 0 * mmToPt, y: 33 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
//     { x: 0 * mmToPt, y: 16 * mmToPt, w: 18 * mmToPt, h: 17 * mmToPt },
//     { x: 0 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
//     { x: 18 * mmToPt, y: 0 * mmToPt, w: 19 * mmToPt, h: 16 * mmToPt }
// ];

// const navamsaBase = { x: pageWidth - 60 * mmToPt - 70 * mmToPt, y: pageHeight - 210 * mmToPt };
// const navamsaCells = [
//     { x: 19 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 15 * mmToPt },
//     { x: 37 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 15 * mmToPt },
//     { x: 55 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 15 * mmToPt },
//     { x: 55 * mmToPt, y: 15 * mmToPt, w: 18 * mmToPt, h: 18 * mmToPt },
//     { x: 55 * mmToPt, y: 33 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
//     { x: 55 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
//     { x: 37 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
//     { x: 19 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
//     { x: 0 * mmToPt, y: 49 * mmToPt, w: 19 * mmToPt, h: 15.5 * mmToPt },
//     { x: 0 * mmToPt, y: 33 * mmToPt, w: 19 * mmToPt, h: 16 * mmToPt },
//     { x: 0 * mmToPt, y: 15 * mmToPt, w: 19 * mmToPt, h: 18 * mmToPt },
//     { x: 0 * mmToPt, y: 0 * mmToPt, w: 19 * mmToPt, h: 15 * mmToPt }
// ];

// app.post('/generate-pdf', upload.single('photo'), async (req, res) => {
//     try {
//         // const pdfBytes = fs.readFileSync('template.pdf');
//         // const pdfDoc = await PDFDocument.load(pdfBytes);
//         // const page = pdfDoc.getPages()[0];
//         const pdfBytes = fs.readFileSync('template.pdf');
//         const pdfDoc = await PDFDocument.load(pdfBytes);
//         const fontBytes = fs.readFileSync('NotoSansTamil-Regular.ttf');
//         const tamilFont = await pdfDoc.embedFont(fontBytes);
//         const page = pdfDoc.getPages()[0];

//         // Add text
//         Object.keys(positions).forEach(key => {
//             if (req.body[key] && positions[key]) {
//                 page.drawText(req.body[key], {
//                     x: positions[key].x,
//                     y: positions[key].y,
//                     size: 10,
//                     font: tamilFont,
//                     color: color
//                 });
//             }
//         });

//         // Add photo
//         if (req.file) {
//             const photoBytes = fs.readFileSync(req.file.path);
//             let photoImage;
//             if (req.file.mimetype === 'image/png') {
//                 photoImage = await pdfDoc.embedPng(photoBytes);
//             } else {
//                 photoImage = await pdfDoc.embedJpg(photoBytes);
//             }
//             page.drawImage(photoImage, {
//                 x: positions.photo.x,
//                 y: positions.photo.y,
//                 width: positions.photo.width,
//                 height: positions.photo.height
//             });
//         }

//         // Add raasi
//         if (req.body.raasi) {
//             const raasiData = JSON.parse(req.body.raasi);
//             raasiData.forEach((text, i) => {
//                 if (raasiCells[i]) {
//                     page.drawText(text, {
//                         x: raasiBase.x + raasiCells[i].x,
//                         y: raasiBase.y - raasiCells[i].y - raasiCells[i].h,
//                         size: 8,
//                         font: tamilFont,
//                         color: color
//                     });
//                 }
//             });
//         }

//         // Add navamsa
//         if (req.body.navamsa) {
//             const navamsaData = JSON.parse(req.body.navamsa);
//             navamsaData.forEach((text, i) => {
//                 if (navamsaCells[i]) {
//                     page.drawText(text, {
//                         x: navamsaBase.x + navamsaCells[i].x,
//                         y: navamsaBase.y - navamsaCells[i].y - navamsaCells[i].h,
//                         size: 8
//                     });
//                 }
//             });
//         }

//         const filledPdfBytes = await pdfDoc.save();
//         res.setHeader('Content-Type', 'application/pdf');
//         res.send(Buffer.from(filledPdfBytes));
//     } catch (error) {
//         console.error(error);
//         res.status(500).send('Error generating PDF');
//     }
// });

// app.listen(3000, () => console.log('Server running on port 3000'));



import express from 'express';
import multer from 'multer';
import { PDFDocument, rgb } from 'pdf-lib';
import fs from 'fs';
import cors from 'cors';



const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: true }));
const upload = multer({ dest: 'uploads/' });


const mmToPt = 2.834645669;
const pageWidth = 595.28;
const pageHeight = 841.89;
const marginTop = 50; // Adjust this value (points from top)
const marginLeft = 20;
const positions = {
    // registerNumber: { x: 28 * mmToPt, y: pageHeight - 8.5 * mmToPt },
    // introducedBy: { x: 83 * mmToPt, y: pageHeight - 48.5 * mmToPt },
    registerNumber: { x: marginLeft + 28 * mmToPt, y: pageHeight - marginTop - 48.5 * mmToPt },
    introducedBy: { x: marginLeft + 83 * mmToPt, y: pageHeight - marginTop - 48.5 * mmToPt },

    inam: { x: 17 * mmToPt, y: pageHeight - 56.4 * mmToPt },
    // name: { x: 18 * mmToPt, y: pageHeight - 64 * mmToPt },
    name: { x: 18 * mmToPt, y: pageHeight - 64 * mmToPt - 10 },  // Adjust +10 or -10

    city: { x: 27 * mmToPt, y: pageHeight - 73.8 * mmToPt },
    dob: { x: 30 * mmToPt, y: pageHeight - 84 * mmToPt },
    time: { x: 84 * mmToPt, y: pageHeight - 84 * mmToPt },
    star: { x: 28 * mmToPt, y: pageHeight - 94 * mmToPt },
    raasiText: { x: 82 * mmToPt, y: pageHeight - 94 * mmToPt },
    height: { x: 20 * mmToPt, y: pageHeight - 104 * mmToPt },
    color: { x: 51 * mmToPt, y: pageHeight - 104 * mmToPt },
    laknam: { x: 88 * mmToPt, y: pageHeight - 104 * mmToPt },
    education: { x: 17 * mmToPt, y: pageHeight - 112 * mmToPt },
    work: { x: 22 * mmToPt, y: pageHeight - 119.5 * mmToPt },
    monthlyIncome: { x: 35 * mmToPt, y: pageHeight - 143 * mmToPt },
    birthOrder: { x: 91 * mmToPt, y: pageHeight - 142.8 * mmToPt },
    youngerBrother: { x: 25 * mmToPt, y: pageHeight - 152 * mmToPt },
    youngerSister: { x: 51 * mmToPt, y: pageHeight - 152 * mmToPt },
    elderBrother: { x: 74 * mmToPt, y: pageHeight - 152 * mmToPt },
    elderSister: { x: 99 * mmToPt, y: pageHeight - 152 * mmToPt },
    fatherName: { x: 32 * mmToPt, y: pageHeight - 160.8 * mmToPt },
    fatherOccupation: { x: 35 * mmToPt, y: pageHeight - 168 * mmToPt },
    motherName: { x: 28 * mmToPt, y: pageHeight - 176.3 * mmToPt },
    motherOccupation: { x: 31 * mmToPt, y: pageHeight - 184.4 * mmToPt },
    expectation: { x: 28 * mmToPt, y: pageHeight - 194 * mmToPt },
    address: { x: 90 * mmToPt, y: pageHeight - 202.9 * mmToPt },
    photo: { x: pageWidth - 0.4 * mmToPt - 102 * mmToPt, y: pageHeight - 55 * mmToPt, width: 102 * mmToPt, height: 147 * mmToPt }
};

const raasiBase = { x: 3 * mmToPt, y: pageHeight - 210 * mmToPt };
const raasiCells = [
    { x: 37 * mmToPt, y: 0 * mmToPt, w: 19 * mmToPt, h: 16 * mmToPt },
    { x: 56.3 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
    { x: 56.3 * mmToPt, y: 16 * mmToPt, w: 18 * mmToPt, h: 17 * mmToPt },
    { x: 56.3 * mmToPt, y: 33 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
    { x: 56.3 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
    { x: 37.6 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
    { x: 18.3 * mmToPt, y: 49 * mmToPt, w: 18.5 * mmToPt, h: 15.5 * mmToPt },
    { x: 0 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
    { x: 0 * mmToPt, y: 33 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
    { x: 0 * mmToPt, y: 16 * mmToPt, w: 18 * mmToPt, h: 17 * mmToPt },
    { x: 0 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
    { x: 18 * mmToPt, y: 0 * mmToPt, w: 19 * mmToPt, h: 16 * mmToPt }
];

const navamsaBase = { x: pageWidth - 60 * mmToPt - 70 * mmToPt, y: pageHeight - 210 * mmToPt };
const navamsaCells = [
    { x: 19 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 15 * mmToPt },
    { x: 37 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 15 * mmToPt },
    { x: 55 * mmToPt, y: 0 * mmToPt, w: 18 * mmToPt, h: 15 * mmToPt },
    { x: 55 * mmToPt, y: 15 * mmToPt, w: 18 * mmToPt, h: 18 * mmToPt },
    { x: 55 * mmToPt, y: 33 * mmToPt, w: 18 * mmToPt, h: 16 * mmToPt },
    { x: 55 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
    { x: 37 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
    { x: 19 * mmToPt, y: 49 * mmToPt, w: 18 * mmToPt, h: 15.5 * mmToPt },
    { x: 0 * mmToPt, y: 49 * mmToPt, w: 19 * mmToPt, h: 15.5 * mmToPt },
    { x: 0 * mmToPt, y: 33 * mmToPt, w: 19 * mmToPt, h: 16 * mmToPt },
    { x: 0 * mmToPt, y: 15 * mmToPt, w: 19 * mmToPt, h: 18 * mmToPt },
    { x: 0 * mmToPt, y: 0 * mmToPt, w: 19 * mmToPt, h: 15 * mmToPt }
];

app.post('/generate-pdf', upload.single('photo'), async (req, res) => {
    try {
        const pdfBytes = fs.readFileSync('template.pdf');
        const pdfDoc = await PDFDocument.load(pdfBytes);
        const page = pdfDoc.getPages()[0];

        const { width, height } = page.getSize();
        console.log('Page size:', width, height);

        const color = req.body.gender === 'male' ? rgb(0.5, 0.25, 0) : rgb(0, 0.5, 0);

        // Add text
        Object.keys(positions).forEach(key => {
            if (req.body[key] && positions[key]) {
                page.drawText(req.body[key], {
                    x: positions[key].x,
                    y: positions[key].y,
                    size: 10,

                    color: color
                });
            }
        });

        // Add photo
        if (req.file && (req.file.mimetype === 'image/jpeg' || req.file.mimetype === 'image/png')) {
            const photoBytes = fs.readFileSync(req.file.path);
            let photoImage;
            if (req.file.mimetype === 'image/png') {
                photoImage = await pdfDoc.embedPng(photoBytes);
            } else {
                photoImage = await pdfDoc.embedJpg(photoBytes);
            }
            page.drawImage(photoImage, {
                x: positions.photo.x,
                y: positions.photo.y,
                width: positions.photo.width,
                height: positions.photo.height
            });
        }

        // Add raasi
        if (req.body.raasi) {
            const raasiData = JSON.parse(req.body.raasi);
            raasiData.forEach((text, i) => {
                if (raasiCells[i]) {
                    page.drawText(text, {
                        x: raasiBase.x + raasiCells[i].x,
                        y: raasiBase.y - raasiCells[i].y - raasiCells[i].h,
                        size: 8,

                        color: color
                    });
                }
            });
        }

        // Add navamsa
        if (req.body.navamsa) {
            const navamsaData = JSON.parse(req.body.navamsa);
            navamsaData.forEach((text, i) => {
                if (navamsaCells[i]) {
                    page.drawText(text, {
                        x: navamsaBase.x + navamsaCells[i].x,
                        y: navamsaBase.y - navamsaCells[i].y - navamsaCells[i].h,
                        size: 8,

                        color: color
                    });
                }
            });
        }

        const filledPdfBytes = await pdfDoc.save();
        res.setHeader('Content-Type', 'application/pdf');
        res.send(Buffer.from(filledPdfBytes));
    } catch (error) {
        console.error(error);
        res.status(500).send('Error generating PDF');
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));
