export default class TestClass {
    // 1. Публичное поле 'counter' с начальным значением 0
    public counter = 0;

    // 2. Публичное статическое поле 'counterStatic' с начальным значением 0
    public static counterStatic = 0;

    // 3. Публичный статический метод 'PI', возвращающий значение Math.PI
    public static PI(): number {
        return Math.PI;
    }

    // 4. Публичный статический метод 'ceil', возвращающий число, округленное в большую сторону
    // Используем Math.ceil, который принимает число.
    public static ceil(num: number): number {
        return Math.ceil(num);
    }
}
