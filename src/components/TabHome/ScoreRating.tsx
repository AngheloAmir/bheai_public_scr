import { Card, CardHeader, CardBody, CircularProgress, Image } from "@nextui-org/react";

export default function ScoreRating() {
    return (
        <>
            <Card className="w-10/12 overflow-hidden mx-auto h-[220px] border-none primary mt-4 pb-4">
                <CardHeader className="flex-col items-start w-full">
                    <h1> Todays Score: </h1>
                </CardHeader>
                <CardBody className="justify-center items-center pb-0 overflow-hidden">
                    <CircularProgress
                        classNames={{
                            svg: "w-36 h-36 drop-shadow-md ",
                            indicator: "stroke-white",
                            track: "stroke-white/10",
                            value: "text-3xl font-semibold text-white",
                        }}
                        value={50}
                        strokeWidth={2}
                        showValueLabel={true}
                    />
                </CardBody>
            </Card>

            {/* <Card className="w-10/12 mx-auto mt-4" >
                <CardHeader className="flex-col items-start w-full">
                    <h1> Current Status: </h1>
                    <p>Beginner</p>
                </CardHeader>

                <CardBody>
                    <Image
                        alt="stage 1"
                        className=" rounded-xl w-full object-contain"
                        src="/s1.png"
                    />
                </CardBody>
            </Card> */}
        </>
    )
}