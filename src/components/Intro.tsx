import { Button, Card, CardBody, CardHeader, Input } from "@nextui-org/react";
import { useState } from "react";
import AddAnomyousUserAcceptedTerms from "../app/ai/supabase/_auth";

export default function Intro({onAccept} : any) {
    const [name, setName] = useState<string>('');

    async function acceptTerms() {
        if(name.length > 0) {
            //await AddAnomyousUserAcceptedTerms( name );
            onAccept();
        }
    }  

    return (
        <div className="pb-10 max-w-2xl mx-auto">
            <Card className="w-11/12 mx-auto mt-5">
                <CardHeader>
                    <h1 className="text-blue-500">Welcome</h1>
                </CardHeader>

                <CardBody className="-mt-5 md:px-5">
                    {`
                    Hi! Welcome to this AI-powered app.
                    This app is aimed at improving your English conversation skills.
                    If you are already very good at English, then this app may not help much.
                    It is ideal for people who are new to English or who are just getting started with it,
                    or who would like to master the basics.
                    ` }
                </CardBody>
            </Card>

            <Card className="w-11/12 mx-auto mt-5">
                <CardHeader>
                    <h1 className="text-blue-500">DISCLAMER AND TERMS AND CONDITION</h1>
                </CardHeader>

                <CardBody className="-mt-5  md:px-5">
                    The AI is not a substitute for professional English teaching.
                    Additionally, its use is limited. As of now,
                    it is for testing and educational purposes only.
                    Most of the images used in the app are from CiCi Android App.
                    <br />
                    <br />
                    <span className="text-red-500">** USE AT YOUR OWN RISK. </span>
                    I am not responsible for what ever happens to you as you use the APP.

                    <br />
                    <br />
                    <span className="text-blue-500">Data Privacy:  </span>
                    The app is designed that IT DO NOT COLLECT any personal data or impormation with exception for your name alias.
                    However, the AI itself may collect personal data from you.

                    <br />
                    <br />
                    <h1 className="text-blue-500">The AI usage is free but will never always available</h1>

                    At somepoint in time, the AI will stop working.
                    Still some of the apps feature will still work.
                </CardBody>
            </Card>


            <Card className="w-11/12 mx-auto mt-5">
                <CardHeader>
                    <h1 className="text-blue-500">Do you read and Accept the terms?</h1>
                </CardHeader>

                <CardBody className="-mt-5">
                    <Input
                        placeholder="Nickname"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <Button
                        className="mt-3"
                        color="primary"
                        onClick={acceptTerms}
                    >
                        I Have Read and Accept the terms and Condition
                    </Button>
                </CardBody>
            </Card>
        </div>
    )
}
