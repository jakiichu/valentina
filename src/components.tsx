import  {type PropsWithChildren} from "react";

// ===== UI COMPONENTS =====

export function Card({ children }: PropsWithChildren) {
    return (
        <div
            style={{
                background: "white",
                borderRadius: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                width: "100%",
                maxWidth: "400px",
            }}
        >
            {children}
        </div>
    );
}

export function CardContent({ children }: PropsWithChildren) {
    return (
        <div
            style={{
                padding: "30px",
                textAlign: "center",
            }}
        >
            {children}
        </div>
    );
}

export function Button({ children, onClick, variant = "primary" }: PropsWithChildren<{ onClick: () => void, variant?: "primary" | "outline" }>) {
    const baseStyle = {
        padding: "12px 24px",
        fontSize: "16px",
        borderRadius: "16px",
        cursor: "pointer",
        border: "none",
        margin: "5px",
        transition: "0.2s",
    };

    const variants = {
        primary: {
            background: "#ff4d88",
            color: "white",
        },
        outline: {
            background: "white",
            color: "#ff4d88",
            border: "2px solid #ff4d88",
        },
    };

    return (
        <button
            onClick={onClick}
            style={{
                ...baseStyle,
                ...variants[variant],
            }}
        >
            {children}
        </button>
    );
}
