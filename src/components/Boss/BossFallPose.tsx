
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
    Bone,
    Euler,
    Quaternion,
    type Object3D,
} from 'three';

interface IBossFallPoseProps {
    model: Object3D;
}

interface IAnimatedBone {
    bone: Bone;
    initialRotation: Quaternion;
}

const DURATION = 1.8;

const smoothstep = (value: number) => {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
};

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

    if (!bone) {
        console.warn(`BossFallPose: не найдена кость ${suffix}`);
        return null;
    }

    return {
        bone,
        initialRotation: bone.quaternion.clone(),
    };
};

export const BossFallPose = ({
                                 model,
                             }: IBossFallPoseProps) => {
    const elapsedRef = useRef(0);

    const rotation = useMemo(() => new Quaternion(), []);
    const euler = useMemo(() => new Euler(), []);

    const bones = useMemo(
        () => ({
            leftShoulder: findBone(
                model,
                'shoulder_L0_shoulder_jnt_083'
            ),
            rightShoulder: findBone(
                model,
                'shoulder_R0_shoulder_jnt_0106'
            ),
            leftArm: findBone(
                model,
                'arm_L0_0_jnt_084'
            ),
            rightArm: findBone(
                model,
                'arm_R0_0_jnt_0107'
            ),
            spine: findBone(
                model,
                'spine_C0_1_jnt_018'
            ),
            head: findBone(
                model,
                'neck_C0_head_jnt_024'
            ),
            leftHip: findBone(
                model,
                'leg_L0_0_jnt_02'
            ),
            rightHip: findBone(
                model,
                'leg_R0_0_jnt_010'
            ),
            leftKnee: findBone(
                model,
                'leg_L0_2_jnt_04'
            ),
            rightKnee: findBone(
                model,
                'leg_R0_2_jnt_012'
            ),
        }),
        [model]
    );

    const pose = (
        target: IAnimatedBone | null,
        x: number,
        y: number,
        z: number,
        local = false
    ) => {
        if (!target) return;

        rotation.setFromEuler(
            euler.set(x, y, z, 'XYZ')
        );

        target.bone.quaternion.copy(target.initialRotation);

        if (local) {
            target.bone.quaternion.multiply(rotation);
        } else {
            target.bone.quaternion.premultiply(rotation);
        }
    };

    useFrame((_, delta) => {
        if (elapsedRef.current >= DURATION) return;

        elapsedRef.current = Math.min(
            elapsedRef.current + delta,
            DURATION
        );

        const time = elapsedRef.current;

        // Сначала подгибаем ноги.
        const stagger = smoothstep(time / 0.5);

        // Затем тело расслабляется при падении.
        const collapse = smoothstep(
            (time - 0.2) / (DURATION - 0.2)
        );

        // Левая нога сильно согнута.
        pose(
            bones.leftHip,
            0,
            0,
            stagger * 0.25 + collapse * 0.35,
            true
        );

        pose(
            bones.leftKnee,
            0,
            0,
            -collapse * 1.1,
            true
        );

        // Правая нога согнута немного слабее.
        pose(
            bones.rightHip,
            0,
            0,
            -collapse * 0.3,
            true
        );

        pose(
            bones.rightKnee,
            0,
            0,
            -collapse * 0.7,
            true
        );

        // Корпус немного сгибается вперёд.
        pose(
            bones.spine,
            collapse * 0.3,
            0,
            collapse * 0.08
        );

        // Разводим плечи в стороны.
        pose(
            bones.leftShoulder,
            0,
            0,
            collapse * 1.0
        );

        pose(
            bones.rightShoulder,
            0,
            0,
            -collapse * 1.0
        );

        // Левая рука вытянута в сторону и вперёд.
        pose(
            bones.leftArm,
            -collapse * 0.35,
            0,
            collapse * 0.15
        );

        // Правая рука слегка поджата.
        pose(
            bones.rightArm,
            -collapse * 0.5,
            0,
            -collapse * 0.15
        );

        // Голова опускается.
        pose(
            bones.head,
            collapse * 0.35,
            0,
            collapse * 0.06
        );
    });

    useEffect(() => {
        return () => {
            Object.values(bones).forEach((target) => {
                if (target) {
                    target.bone.quaternion.copy(
                        target.initialRotation
                    );
                }
            });
        };
    }, [bones]);

    return null;
};
