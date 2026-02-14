import './App.css'
import { useState } from "react";
import { motion } from "framer-motion";
import {Button, Card, CardContent} from "./components.tsx";
function App() {
    const [yesSize, setYesSize] = useState(1);
    const [answeredYes, setAnsweredYes] = useState(false);

    const handleNoClick = () => {
        setYesSize((prev) => prev + 0.3);
    };

    const handleYesClick = () => {
        setAnsweredYes(true);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300 p-4">
            <Card >
                <CardContent >
                    {!answeredYes ? (
                        <>
                            <motion.h1
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.5 }}
                                className="text-3xl font-bold text-rose-500"
                            >
                                💖 Ты будешь моей валентинкой? 💖
                            </motion.h1>

                            <div className="flex items-center justify-center gap-4 pt-4 relative">
                                <motion.div
                                    animate={{ scale: yesSize }}
                                    transition={{ type: "spring", stiffness: 200 }}
                                >
                                    <Button
                                        onClick={handleYesClick}
                                    >
                                        Да 💘
                                    </Button>
                                </motion.div>

                                <Button
                                    variant="outline"
                                    onClick={handleNoClick}
                                >
                                    Нет 🙈
                                </Button>
                            </div>
                        </>
                    ) : (
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="space-y-4"
                        >
                            <div className="text-4xl">🥰💞💝</div>
                            <h2 className="text-2xl font-bold text-rose-500">
                                Урааа! 💖
                            </h2>
                            <p className="text-lg text-gray-700">
                                Теперь ты официально моя валентинка!
                            </p>
                        </motion.div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

export default App
