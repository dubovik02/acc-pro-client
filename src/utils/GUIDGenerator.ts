/**
 * Класс генерации GUID
 */

export default class GUIDGenerator {
  // constructor() {}

  /**
   * Формирует уникальный GUID
   * @returns значение GIUD/UUID
   */
  static createId(): string {
    function S4(): string {
      return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
    }

    function guid(): string {
      return (
        S4() + S4() + '-' + S4() + '-' + S4() + '-' + S4() + '-' + S4() + S4() + S4()
      );
    }

    return guid();
  }
}
