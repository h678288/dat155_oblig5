"use strict";

import {
    AmbientLight,
    Color,
    Mesh,
    MeshBasicMaterial,
    MeshPhongMaterial,
    Object3D, PointLight,
    SphereGeometry,
    TextureLoader, Vector2
} from "../build/three.module.js";
import SimpleColorMaterial from "./SimpleColorMaterial.js";

export class SolarSystem {
    constructor(scene) {
        let sunRadius = 5;
        let widthSegments = 64;
        let heightSegments = 64;

        this.textureLoader = new TextureLoader();

        this.centerOfSystem = new Object3D();

        // this.centerOfSystem.position.setZ(-30); // Uncomment if VR is implemented
        
        scene.add(this.centerOfSystem);

        this.sun = this.createSphericalBody({
            radius: sunRadius, widthSegments, heightSegments,
            assetUrl: 'assets/texture_sun.jpg',
            MaterialType: SimpleColorMaterial
        });

        this.centerOfSystem.add(this.sun)

        this.earthOrbitNode = new Object3D();

        this.centerOfSystem.add(this.earthOrbitNode);

        this.earth = this.createSphericalBody({
            radius: sunRadius * 0.5,
            widthSegments, heightSegments,
            shininess: 10,
            assetUrl: 'assets/texture_earth.jpg',
            MaterialType: SimpleColorMaterial,
            specularMapUrl: 'assets/earthspec1k.jpg',
            normalMapUrl: 'assets/2k_earth_normal_map.png'
        });

        this.earth.position.x = 15;

        this.earthOrbitNode.add(this.earth);

        this.marsOrbitNode = new Object3D();
        this.centerOfSystem.add(this.marsOrbitNode);

        this.mars = this.createSphericalBody({
            radius: sunRadius * 0.25,
            widthSegments, heightSegments,
            assetUrl: 'assets/2k_mars.jpg',
            MaterialType: SimpleColorMaterial
        });
        this.mars.position.x = 25;
        this.marsOrbitNode.add(this.mars);

        this.jupiterOrbitNode = new Object3D();
        this.centerOfSystem.add(this.jupiterOrbitNode);

        this.jupiter = this.createSphericalBody({
            radius: sunRadius * 1.5,
            widthSegments, heightSegments,
            assetUrl: 'assets/2k_jupiter.jpg',
            MaterialType: SimpleColorMaterial
        });
        this.jupiter.position.x = 40;
        this.jupiterOrbitNode.add(this.jupiter);

        this.sunLight = new PointLight(0xFFFFFF, 3);
        this.sun.add(this.sunLight);

        this.ambientLight = new AmbientLight(0xFFFFFF, 0.2);

        scene.add(this.ambientLight);
    }


    animate() {
        this.rotateObject(this.sun, [0, 0.005, 0]);
        this.rotateObject(this.earthOrbitNode, [0, 0.01, 0]);
        this.rotateObject(this.earth, [0, 0.005, 0]);
        this.rotateObject(this.marsOrbitNode, [0, 0.008, 0]);
        this.rotateObject(this.mars, [0, 0.005, 0]);
        this.rotateObject(this.jupiterOrbitNode, [0, 0.002, 0]);
        this.rotateObject(this.jupiter, [0, 0.005, 0]);
    }


    rotateObject(object, rotation) {
        object.rotation.x += rotation[0];
        object.rotation.y += rotation[1];
        object.rotation.z += rotation[2];
    }

    /**
     *  Creates a sphere mesh given the given parameters
     *
     * @param radius : number
     * @param widthSegments : number
     * @param heightSegments : number
     * @param assetUrl : URL
     * @param color : Color
     * @param MaterialType : Material
     * @param shininess : number
     * @param normalMapUrl : URL
     * @param specularMapUrl : URL
     */
    createSphericalBody({
        radius = 5, widthSegments = 64, heightSegments = 64,
        assetUrl = undefined,
        color = new Color(0xFFFFFF),
        MaterialType = MeshBasicMaterial,
        shininess = 0,
        normalMapUrl = undefined,
        specularMapUrl = undefined
    }) {
        let geometry = new SphereGeometry(radius, widthSegments, heightSegments);

        let texture = assetUrl ? this.textureLoader.load(assetUrl) : null;
        let nMap = normalMapUrl ? this.textureLoader.load(normalMapUrl) : null;
        let specMap = specularMapUrl ? this.textureLoader.load(specularMapUrl) : null;

        let mat = new MaterialType(
            {
                mapInParameters: texture,
                colorInParameters: color
            });

        return new Mesh(geometry, mat);
    }
}
