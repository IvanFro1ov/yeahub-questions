import styles from './styles.module.css';

export const Button = ({
    children,
    onClick,
    variant = 'outline',
    type = 'button',
    disabled = false,
}) => {
    return (
        <button
            className={`${styles.button} ${styles[variant]}`}
            type={type}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};
