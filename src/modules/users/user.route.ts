import { Router } from "express";
import { userController } from "./user.controller.js";
import auth from "../../middleware/auth.js";
import { USER_ROLE } from "../../middleware/types/index.js";

const router = Router();

router.post('/', userController.createUser);
router.get('/', auth(USER_ROLE.admin,USER_ROLE.agent),userController.getAllUser)
router.get('/:id',auth(USER_ROLE.admin,USER_ROLE.user), userController.getSingleUser)
router.put('/:id', userController.updateUser)
router.delete('/:id',userController.deleteUser)

export const userRoute = router;