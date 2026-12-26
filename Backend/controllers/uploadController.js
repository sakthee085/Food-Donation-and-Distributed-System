export const uploadImage = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "No Image Uploaded"

            });

        }

        res.status(200).json({

            success: true,

            image: req.file.path

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: "Upload Failed"

        });

    }

};