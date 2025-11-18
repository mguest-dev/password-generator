import s from './style.module.css';
import { PasswordGeneratorHeader } from "../PasswordGeneratorHeader/PasswordGeneratorHeader.jsx";
import { PasswordGeneratorBody } from "../PasswordGeneratorBody/PasswordGeneratorBody.jsx";
import { PasswordGeneratorFooter } from "../PasswordGeneratorFooter/PasswordGeneratorFooter.jsx";
import {useState} from "react";

export function PasswordGeneratorCard(props) {
    const [password, setPassword] = useState("Amazing Password")

    return (
        <>
            <div className={s.root}>
                <div>PasswordGeneratorCard</div>
                <div className={s.main}>
                    <PasswordGeneratorHeader />
                    <PasswordGeneratorBody onSubmit={setPassword} />
                </div>
                <PasswordGeneratorFooter className={s.footer} password={password} />
            </div>

        </>
    )
}