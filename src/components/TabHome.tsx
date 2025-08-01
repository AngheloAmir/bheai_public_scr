import { Card, CardBody, CardHeader, Image } from "@nextui-org/react";
import ScoreRating  from "./TabHome/ScoreRating";
import useNewsState from "../appcontext/news";

import parse from 'html-react-parser';
function MyComponent() {
    const news          = useNewsState.use.news();
    const htmlString    = news.text;
    const reactElement  = parse(htmlString);
    return reactElement;
}

export default function TabHome() {
    const news = useNewsState.use.news();

    return (
        <div>
            {/* <Card className="w-10/12 mx-auto mt-4">
                <CardBody>
                    <Image
                        alt="stage 1"
                        className=" rounded-xl w-full object-contain"
                        src="/home.jpg"
                    /> 
                    <h1 className="w-full text-center mt-1">Welcome</h1>
                    <p>
                        Hello! Welcome to the <b style={{color: '#0070f3'}}>AI English App Helper</b>. This app is here to help you get better at English with AI.
                    </p>
                </CardBody>
            </Card> */}

            <Card className="w-10/12 mx-auto mt-4">
                <CardBody>
                    <Image
                        alt="stage 1"
                        className=" rounded-xl w-full object-contain"
                        src={news.image}
                    /> 
                    <h1 className="w-full text-center mt-1">News</h1>
                    <MyComponent />
                </CardBody>
            </Card>

            {/* <ScoreRating /> */}
            <div className="h-[20px] w-full"> </div>
        </div>
    )
}
