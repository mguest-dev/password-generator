import s from './style.module.css';
import lockIcon from '../../assets/lock.svg';

export function PasswordGeneratorHeader(props) {
    return (
        <>
            <div className={s.root}>
                <img className={s.icon} src={lockIcon} alt="lock icon" />
                <div className={s.title}>Password Generator</div>
            </div>
        </>
    )
}