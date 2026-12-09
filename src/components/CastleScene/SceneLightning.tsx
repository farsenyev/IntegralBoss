
export const SceneLighting = () => {
    return (
        <>
            {/* Мягкий общий свет */}
            {/*<ambientLight intensity={0.4} />*/}

            {/* Холодный лунный свет */}
            <directionalLight
                position={[-3, 5, 5]}
                color="#b9d8ff"
                intensity={2.2}
            />

            {/* Магический свет за воротами */}
            {/*<pointLight*/}
            {/*    position={[0, 1.2, -1.2]}*/}
            {/*    color="#62ff57"*/}
            {/*    intensity={45}*/}
            {/*    distance={5}*/}
            {/*    decay={2}*/}
            {/*/>*/}
        </>
    );
};
