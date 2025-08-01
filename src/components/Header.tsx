import React, { useEffect, useRef } from "react";
import {Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Link, Button, Textarea, useDisclosure } from "@nextui-org/react";
import useUserPrefState from "../appcontext/userpreferences";
import {  Bot }         from "lucide-react";
import MainModalWindow  from "./ExtraFeatures/MainModalWindow";

export default function Header() {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [isMenuOpen, setIsMenuOpen]    = React.useState(false);
    const { inivitationCode, setInvitationCode } = useUserPrefState();
    
    const loaded = useRef(false);
    useEffect(() => {
        if(loaded.current) return;
        loaded.current = true;
        
        const storedCode = window.localStorage.getItem("invitationCode");
        if( storedCode === null ) return;

        const datajson = JSON.parse( storedCode );
        if(storedCode) setInvitationCode(datajson.name, datajson.key);
    }, []);

    return (
        <>
        <Navbar onMenuOpenChange={setIsMenuOpen} className="select-none h-14">
            <NavbarContent>
                <NavbarMenuToggle
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    className="w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] lg:w-[48px] lg:h-[48px] rounded-full"
                />
                <NavbarBrand >
                    <img src="/icon512_maskable.png" alt="bheai_logo"  width={32} height={32} className="mr-2"/> 
                    <p >
                        BheAI English Center
                        <span className="hidden md:block ml-5 opacity-50">
                            This app is optimize for Mobile Devices
                        </span>

                    </p>
                </NavbarBrand>
            </NavbarContent>

            <NavbarContent justify="end">
                <NavbarItem>
                    <Button as={Link} color="success" variant="flat" onClick={onOpen}>
                        <Bot />
                        <span className="hidden md:block">Extra Features</span>
                    </Button>
                </NavbarItem>
        </NavbarContent>

        <NavbarMenu style={{ marginTop: '-12px', maxHeight: '50vh' }}>
            <NavbarMenuItem>
                <div className="w-full max-w-3xl mx-auto">
                    <h1>Got an Invitation Code?</h1>
                    <p className="text-sm">Invitation code removes any access restriction</p>
                    <Textarea
                        placeholder="Invitation Name"
                        className="h-1 mt-3"
                        value={inivitationCode.name}
                        onChange={(e) => {
                            setInvitationCode( e.target.value, inivitationCode.key );
                            window.localStorage.setItem('invitationCode', JSON.stringify({ name: e.target.value, key: inivitationCode.key }));
                        }}
                    />
                    <br />
                    <Textarea
                        placeholder="Invitation Key"
                        className="h-1 mt-5"
                        value={inivitationCode.key}
                        onChange={(e) => {
                            setInvitationCode( inivitationCode.name, e.target.value );
                            window.localStorage.setItem('invitationCode', JSON.stringify({ name: inivitationCode.name, key: e.target.value }));
                        }}
                    />
                </div>
            </NavbarMenuItem>
        </NavbarMenu>
        </Navbar>

        <MainModalWindow
            isOpen={isOpen}
            onOpenChange={onOpenChange}
        />
    </>
    );
}
