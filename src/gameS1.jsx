import * as THREE from 'three';
import React, {useEffect, useRef, useState} from 'react';
import { PointerLockControls } from 'three-stdlib';
import './gameS1.css'

function GameS1(){
    
    const [buttonVisible, setButtonVisible] = useState(false);
    const [running, setRunning] = useState(false);
    const mountRef = useRef(null)

    const hideButton = ()=>{
        setButtonVisible(true);
    };
    let camera;
    useEffect(()=>{
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth/ window.innerHeight,
            0.1,
            1000
        );
        
        camera.position.z = 240;

        const renderer = new THREE.WebGLRenderer({antialias: true});
        renderer.setSize(window.innerWidth, window.innerHeight);
        // renderer.setClearColor(0x87CEEB, 1);
        renderer.setClearColor(0xffffff, 1);

        mountRef.current.appendChild(renderer.domElement);

        const controlers = new PointerLockControls(camera, mountRef.current);

        function playGame(){
           if(buttonVisible){
            controlers.lock();
            //console.log("from inside: ", buttonVisible)
           }
        }
        playGame()

        controlers.addEventListener('unlock', ()=>{setButtonVisible(false)})

        // const geometry = new THREE.BoxGeometry(1, 1, 1);
        // const material = new THREE.MeshBasicMaterial({color: 0xff0000});
        // const cube = new THREE.Mesh(geometry, material);

        // scene.add(cube);
        
        const textureLoader = new THREE.TextureLoader();
        const groundTextrue = textureLoader.load('images/grass-2.jpg');

       
        groundTextrue.wrapS = THREE.RepeatWrapping; 
        groundTextrue.wrapT = THREE.RepeatWrapping; 
        groundTextrue.repeat.set(30, 30)

        const groundPlaneGeometry = new THREE.PlaneGeometry(300, 500);
        const groundPlaneMaterial = new THREE.MeshBasicMaterial({
            map: groundTextrue,
            side:  THREE.DoubleSide,
        });
        const ground = new THREE.Mesh(groundPlaneGeometry, groundPlaneMaterial);

        ground.rotation.x = Math.PI/2;
        ground.position.y = -10;

        scene.add(ground)
        
        const objectGroup = new THREE.Group();
        scene.add(objectGroup)

         const leftSideTexttrue = textureLoader.load('images/mountain.jpg');

        const leftSide = new THREE.Mesh(new THREE.BoxGeometry(500, 200, 0.01),
                                        new THREE.MeshBasicMaterial({
                                            map: leftSideTexttrue
                                        }));

        leftSide.rotation.y = -Math.PI/2;
        leftSide.position.x = -150;
        leftSide.position.y = 80;

         const rightSideTexttrue = textureLoader.load('images/mountain.jpg');

        const rightSide = new THREE.Mesh(new THREE.BoxGeometry(500, 200, 0.01),
                                        new THREE.MeshBasicMaterial({
                                            map: rightSideTexttrue
                                        }));

        rightSide.rotation.y = Math.PI/2;
        rightSide.position.x = 150;
        rightSide.position.y = 80;

        const wallTextrue = textureLoader.load('images/wall.jpg');

        wallTextrue.wrapS = THREE.RepeatWrapping; 
        wallTextrue.wrapT = THREE.RepeatWrapping; 
        wallTextrue.repeat.set(5, 5)

        const leftWall = new THREE.Mesh(new THREE.BoxGeometry(500, 60, 0.01),
                                        new THREE.MeshBasicMaterial({
                                            map : wallTextrue
                                        })
                                    );
        
        leftWall.rotation.y = Math.PI/2;
        leftWall.position.x = -130;
        leftWall.position.y = 10;

        const rightWall = new THREE.Mesh(new THREE.BoxGeometry(500, 60, 0.01),
                                        new THREE.MeshBasicMaterial({
                                            map : wallTextrue
                                        })
                                    );

        rightWall.rotation.y = Math.PI/2;
        rightWall.position.x = 130;
        rightWall.position.y = 10;

        const frontWall1 = new THREE.Mesh(new THREE.BoxGeometry(150, 100, 0.01),
                                        new THREE.MeshBasicMaterial({
                                            map : wallTextrue
                                        })
                                    );

        frontWall1.position.z = -240;
        frontWall1.position.x = 120;
        frontWall1.position.y = 10;

        const frontWall2 = new THREE.Mesh(new THREE.BoxGeometry(150, 100, 0.01),
                                        new THREE.MeshBasicMaterial({
                                            map : wallTextrue
                                        })
                                    );

        frontWall2.position.z = -240;
        frontWall2.position.x = -120;
        frontWall2.position.y = 10;

        const backWall = new THREE.Mesh(new THREE.BoxGeometry(300, 60, 0.01),
                                        new THREE.MeshBasicMaterial({
                                            map : wallTextrue
                                        })
                                    );

        backWall.position.z = 250;
        // backWall.position.x = -120;
        backWall.position.y = 10;



        objectGroup.add(leftSide, rightSide, leftWall, rightWall, frontWall1, frontWall2, backWall);

        for(let i = 0; i <= objectGroup.length; i++){
            objectGroup.children[i].BBox = new THREE.Box3();
            objectGroup.children[i].BBox.setFromObject(objectGroup.children[i])
        }

        let collisionDetected = false;
function cheekCollesion(){
    collisionDetected = false
    const playerBoundingBox = new THREE.Box3();
    const cameraWorldPosition = new THREE.Vector3();
    camera.getWorldPosition(cameraWorldPosition);
    playerBoundingBox.setFromCenterAndSize(
        cameraWorldPosition,
        new THREE.Vector3(1, 1, 1)
    );
    for (let i = 0; i < objectGroup.children.length; i++){
        const wall = objectGroup.children[i];
        wall.BBox.setFromObject(wall);
        if (playerBoundingBox.intersectsBox(wall.BBox)){
            collisionDetected = true;
            break;
        }
    }
}
        
        document.addEventListener('keydown', (event)=>{

            if(event.keyCode == 32){
                if(running){
                    setRunning(false)
                }else{
                    setRunning(true)
                    //console.log(running)
                }
            }
        })

        document.addEventListener('keydown', (event)=>{

            const previousPosition = camera.position.clone();

            let keyCode = event.keyCode;
            if(buttonVisible){
                if(keyCode == 37){
                    if(running){
                        controlers.moveRight(-0.3)
                    }else{
                        controlers.moveRight(-0.05);
                    }
                }
                if(keyCode == 39){
                    if(running){
                        controlers.moveRight(0.3)
                    }else{
                        controlers.moveRight(0.05);
                    }
                }
                if(keyCode == 38){
                    if(running){
                        controlers.moveForward(0.3)
                    }else{
                        controlers.moveForward(0.05);
                    }
                }
                if(keyCode == 40){
                    if(running){
                        controlers.moveForward(-0.3)
                    }else{
                        controlers.moveForward(-0.05)
                    }
                }
                cheekCollesion();
                if(collisionDetected){
                    camera.position.copy(previousPosition);
                }
            }
        })

        const rendererLoop = ()=>{
            renderer.render(scene, camera);
            requestAnimationFrame(rendererLoop);
        }

        rendererLoop();

        return ()=>{
            renderer.dispose();
            mountRef.current.removeChild(renderer.domElement);
            controlers.removeEventListener('unlock', setButtonVisible);
        };

    }, [buttonVisible, running]);

    return(
        <div ref={mountRef}>
            <button className={ buttonVisible ?   "unvisible" : 'play-button'} onClick={hideButton}>Play</button>
        </div>
    )
}
export default GameS1;

