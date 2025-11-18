import s from './style.module.css';
import { generatePassword } from '../../lib/passwords.js';



export function PasswordGeneratorBody(props) {

    const submit = (e) => {
        e.preventDefault();
        let formData = {};
        new FormData(e.currentTarget).forEach((value, key) => {
            formData[key] = value;
        })
        props.onSubmit(generatePassword(formData));
        console.log(formData);
    }

    return (
        <>
            <form onSubmit={submit} className={s.form}>
                <div className={s.grid_container}>
                    <div  className={s.grid_item}>
                        <label htmlFor={"size"}>Size: </label>
                        <select id={"size"} name={"size"} defaultValue={12}>
                            <option value={8}>8</option>
                            <option value={12}>12</option>
                            <option value={16}>16</option>
                        </select>
                    </div>

                    <div className={s.grid_item}>
                        <label htmlFor={"uppercase"}>Uppercase</label>
                        <input id={"uppercase"} name={"uppercase"} type={'checkbox'} defaultChecked/>
                    </div>

                    <div className={s.grid_item}>
                        <label htmlFor={"numbers"}>Numbers</label>
                        <input id={"numbers"} name={"numbers"} type={'checkbox'} defaultChecked/>
                    </div>

                    <div className={s.grid_item}>
                        <label htmlFor={"specials"}>Specials</label>
                        <input id={"specials"} name={"specials"} type={'checkbox'} defaultChecked/>
                    </div>
                </div>
                <div className={s.btn_container}>
                    <button className={s.btn_generate} type={"submit"}>GENERATE</button>
                </div>
            </form>
        </>
    )
}