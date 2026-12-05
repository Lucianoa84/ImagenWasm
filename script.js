console.log("SCRIPT C CARGADO");

Module.onRuntimeInitialized = () => {

    const canvas =
        document.getElementById("canvas");

    const ctx =
        canvas.getContext("2d");

    const image = new Image();

    image.src = "foto.jpg";

    image.onload = () => {

        canvas.width =
            image.width;

        canvas.height =
            image.height;

        ctx.drawImage(
            image,
            0,
            0
        );
    };

    document
    .getElementById("btnGray")
    .addEventListener("click", () => {

        const imageData =
            ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            );

        const pixels =
            imageData.data;

        const ptr =
            Module._malloc(
                pixels.length
            );

        Module.HEAPU8.set(
            pixels,
            ptr
        );

        Module._apply_grayscale(
            ptr,
            canvas.width *
            canvas.height
        );

        const result =
            Module.HEAPU8.slice(
                ptr,
                ptr + pixels.length
            );

        imageData.data.set(
            result
        );

        ctx.putImageData(
            imageData,
            0,
            0
        );

        Module._free(ptr);
    });
};