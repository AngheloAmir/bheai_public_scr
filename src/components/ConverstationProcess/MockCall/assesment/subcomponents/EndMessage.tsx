import useTTSState from "@/src/appcontext/ttsspeaker";
import { Card, CardBody, CardFooter, Button } from "@nextui-org/react"
import { useEffect } from "react";
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

interface Props {
    userResponsePerQuestion: string[],
    questionList:  string[];
    title :string;
}

export default function EndMessage( props :Props) {
    const speak  = useTTSState.use.speak();

    useEffect(() => {
        speak( 'Thanks for taking our quick assessment. Hope you got some valuable feedback. Have a good day!')
    }, [])

    async function createPdf() {
        const pdfDoc = await PDFDocument.create()
        const font   = await pdfDoc.embedFont(StandardFonts.Helvetica)
        const page   = pdfDoc.addPage()
        const { height } = page.getSize()
        let fontSize = 16;

        page.drawText( props.title, {
            x: 50,
            y:    height - ( 2* fontSize ),
            size: fontSize,
            font: font,
            color: rgb(0, 0.53, 0.71),
        });

        fontSize = 10;
        for(let i = 0; i < props.questionList.length; i++) {
            page.drawText( props.questionList[i], {
                x: 10,
                y:    height - ( (5 + (i *2) ) * fontSize ),
                size: fontSize,
                font: font,
                color: rgb(0, 0.53, 0.71),
            });
            page.drawText( "" + props.userResponsePerQuestion[i], {
                x: 10,
                y:    height - ( (5 + (i *2) + 1) * fontSize ),
                size: fontSize,
                font: font,
                color: rgb(0, 0, 0),
            });
        }
      
        const pdfBytes = await pdfDoc.save();
        const pdfUrl  = URL.createObjectURL(new Blob([pdfBytes], { type: 'application/pdf' }));

        const downloadLink       = document.createElement('a');
        downloadLink.href        = pdfUrl;
        downloadLink.download    = props.title + '.pdf';
        downloadLink.textContent = 'Download PDF';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    }

    return (
        <div className="mb-5 pb-5">
            <Card className="w-11/12 mx-auto mt-5">
                <CardBody>
                    <p> Thanks for taking our quick assessment. Hope you got some valuable feedback. Have a good day! </p>
                </CardBody>
                <CardFooter>
                    <Button color="success" onClick={createPdf}>
                        Download my Response as PDF
                    </Button>
                </CardFooter>
            </Card>

            { props.userResponsePerQuestion.map( (question, index) => {
                return (
                    <Card className="w-11/12 mx-auto mt-2" key={index}>
                        <CardBody>
                            <p> <b className="text-yellow-500">Question:  </b> { `${props.questionList[index]}`} </p>
                            <p>  <b className="text-yellow-500">Response: </b> { `${question}`} </p> 
                        </CardBody>
                    </Card>
                )
            })}
        </div>
    )
}
