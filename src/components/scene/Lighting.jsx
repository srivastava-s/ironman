export default function Lighting() {
    return (
        <>
            <ambientLight intensity={0.4} />

            <directionalLight
                castShadow
                position={[5, 8, 5]}
                intensity={1.2}
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
            />

            <hemisphereLight
                skyColor={"white"}
                groundColor={"#777"}
                intensity={0.6}
            />
        </>
    );
}
