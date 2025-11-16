input.onButtonPressed(Button.A, function on_button_pressed_a() {
    
    if (row == 4) {
        stack = column
    } else if (column != stack) {
        GameOver = 1
    }
    
})
let stack = 0
let row = 0
let column = 0
let GameOver = 0
GameOver = 0
column = 2
row = 4
let speed = 500
let direction = 1
basic.forever(function on_forever() {
    
    if (GameOver == 0) {
        led.plot(column, row)
        basic.pause(speed)
        led.unplot(column, row)
        column += direction
        if (column == 0 || column == 4) {
            direction = direction * -1
        }
        
    }
    
})
