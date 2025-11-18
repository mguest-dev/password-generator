import s from './style.module.css';
import copyPasteIcon from '../../assets/copy-paste.svg';

export function PasswordGeneratorFooter(props) {
    function copyToClipboard() {
        navigator.clipboard.writeText(props.password);
    }

    return (
        <>
            <div className={s.footer}>
                <div>{props.password}</div>
                <img onClick={copyToClipboard} className={s.copyPasteIcon} src={copyPasteIcon} alt="copy-paste" />
            </div>

        </>
    )
}
