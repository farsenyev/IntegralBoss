
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Bone, Object3D, Quaternion, Vector3 } from 'three';

interface IBossCelebrateProps {
    model: Object3D;
}

interface IAnimatedBone {
    bone: Bone;
    initialRotation: Quaternion;
}

const X_AXIS = new Vector3(1, 0, 0);
const Z_AXIS = new Vector3(0, 0, 1);

const findBone = (
    model: Object3D,
    suffix: string
): IAnimatedBone | null => {
    const matches: Bone[] = [];

    model.traverse((object) => {
        if (
            object instanceof Bone &&
            object.name.endsWith(suffix)
        ) {
            matches.push(object);
        }
    });

    const bone = matches[0];

    return bone
        ? {
            bone,
            initialRotation: bone.quaternion.clone(),
        }
        : null;
};

export const BossCelebrate = ({
                                  model,
                              }: IBossCelebrateProps) => {
    const elapsed = useRef(0);
    const rotation = useMemo(() => new Quaternion(), []);

    const bones = useMemo(
        () => ({
            leftArm: findBone(model, 'shoulder_L0_shoulder_jnt_083'),
            rightArm: findBone(model, 'shoulder_R0_shoulder_jnt_0106'),

            // Добавляем
            leftUpperArm: findBone(model, 'arm_L0_0_jnt_084'),
            rightUpperArm: findBone(model, 'arm_R0_0_jnt_0107'),

            head: findBone(model, 'neck_C0_head_jnt_024'),
            spine: findBone(model, 'spine_C0_1_jnt_018'),
            jaw: findBone(model, 'mouth_C0_jaw_jnt_052'),
            leftHip: findBone(model, 'leg_L0_0_jnt_02'),
            rightHip: findBone(model, 'leg_R0_0_jnt_010'),

            leftKnee: findBone(model, 'leg_L0_2_jnt_04'),
            rightKnee: findBone(model, 'leg_R0_2_jnt_012'),
        }),
        [model]
    );

    const poseLocal = (
        target: IAnimatedBone | null,
        axis: Vector3,
        angle: number
    ) => {
        if (!target) return;

        target.bone.quaternion
            .copy(target.initialRotation)
            .multiply(rotation.setFromAxisAngle(axis, angle));
    };

    // Вращаем относительно исходной позы скелета.
    const pose = (
        target: IAnimatedBone | null,
        axis: Vector3,
        angle: number
    ) => {
        if (!target) return;

        target.bone.quaternion
            .copy(target.initialRotation)
            .premultiply(rotation.setFromAxisAngle(axis, angle));
    };

    const initialY = useMemo(() => model.position.y, [model]);

    // eslint-disable-next-line react-hooks/immutability
    useFrame((_, delta) => {
        elapsed.current += Math.min(delta, 0.05);

        const t = elapsed.current;

        // Плавно поднимаем руки при появлении босса.
        const progress = Math.min(t / 0.9, 1);
        const intro = progress * progress * (3 - 2 * progress);

        // Один плавный присед примерно каждые 2 секунды
        const squat = intro * (1 - Math.cos(t * 3)) / 2;

        // Слегка сгибаем бёдра
        poseLocal(bones.leftHip, Z_AXIS, squat * 0.1);
        poseLocal(bones.rightHip, Z_AXIS, squat * 0.1);

        // Сгибаем колени
        poseLocal(bones.leftKnee, Z_AXIS, -squat * 0.2);
        poseLocal(bones.rightKnee, Z_AXIS, -squat * 0.2);

        // eslint-disable-next-line react-hooks/immutability
        model.position.y = initialY - squat * 0.035;

        const leftWave = Math.sin(t * 5) * 0.07;
        const rightWave = Math.sin(t * 5 + 0.9) * 0.07;

        // Плечи слегка разводим в стороны
        pose(bones.leftArm, Z_AXIS, intro * 0.5);
        pose(bones.rightArm, Z_AXIS, -intro * 0.5);

        // Основной подъём рук выполняем отдельными костями
        pose(
            bones.leftUpperArm,
            X_AXIS,
            intro * (-1.15 + leftWave)
        );

        pose(
            bones.rightUpperArm,
            X_AXIS,
            intro * (-1.15 + rightWave)
        );

        // Запрокидывание и покачивание головы.
        pose(
            bones.head,
            X_AXIS,
            intro * (-0.22 + Math.sin(t * 6) * 0.07)
        );

        // Открывание челюсти при смехе.
        pose(
            bones.jaw,
            X_AXIS,
            intro * (0.25 + Math.sin(t * 12) * 0.12)
        );

        // Покачивание корпуса.
        pose(
            bones.spine,
            Z_AXIS,
            intro * Math.sin(t * 2.7) * 0.055
        );
    });

    // При отключении анимации восстанавливаем позу.
    useEffect(() => {
        return () => {
            model.position.y = initialY;

            Object.values(bones).forEach((target) => {
                if (target) {
                    target.bone.quaternion.copy(target.initialRotation);
                }
            });
        };
    }, [bones, model, initialY]);

    return null;
};
