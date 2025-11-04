import { regularExps } from "../../../config";

export interface UpdateUserDtoInterface {
  name?: string;
  email?: string;
  password?: string;
  rol?: string;
  state?: boolean;
}

export class UpdateUserDto {
  private constructor(public readonly user: UpdateUserDtoInterface) {}

  // Devuelve solo los campos que fueron enviados
  get values() {
    const returnObj: { [key: string]: any } = {};
    if (this.user.name) returnObj.name = this.user.name;
    if (this.user.email) returnObj.email = this.user.email;
    if (this.user.password) returnObj.password = this.user.password;
    if (this.user.rol) returnObj.rol = this.user.rol;
    if (typeof this.user.state === "boolean") returnObj.state = this.user.state;
    return returnObj;
  }

  static update(props: { [key: string]: any }): [string?, UpdateUserDto?] {
    const { name, email, password, rol, state, ...extra } = props;

    if (Object.keys(extra).length > 0)
      return ["Campos no permitidos: " + Object.keys(extra).join(", ")];

    if (email && !regularExps.email.test(email))
      return ["Email no válido"];

    if (password && password.length < 6)
      return ["La contraseña debe tener al menos 6 caracteres"];

    return [undefined, new UpdateUserDto({ name, email, password, rol, state })];
  }
}
